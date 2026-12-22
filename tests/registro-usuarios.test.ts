import assert from 'node:assert/strict';
import { afterEach, test, mock } from 'node:test';
import type { NextFunction, Request, Response } from 'express';
import Usuario from '../src/models/UsuarioModels/usuariosModels.js';
import UsuarioRol from '../src/models/UsuarioModels/usuario_rol_models.js';
import CatRol from '../src/models/CatModels/cat_rol_models.js';
import CatEstadoUsuario from '../src/models/UsuarioModels/cat_estado_usuario_models.js';
import { db_Connection_MySql } from '../src/Database/configDB.js';
import { postUsuario } from '../src/controllers/UsuarioControllers/usuariosControllers.js';
import { getUsuarioRoles } from '../src/controllers/UsuarioControllers/usuario_rol_controller.js';
import { validarAdmin } from '../src/midelleware/validarAdmin.js';

afterEach(() => mock.restoreAll());

function response() {
    const result: { status: number; body: any } = { status: 200, body: null };
    const res = {
        status(code: number) { result.status = code; return this; },
        json(body: unknown) { result.body = body; return this; }
    };
    return { result, res: res as unknown as Response };
}

function request() {
    return {
        usuario: { id: 7 },
        body: {
            cuenta: 'jlopez', correo: 'jlopez@example.org', contrasena: 'ClaveSegura1!',
            nombres: 'Juan', apellidos: 'López', id_rol: 4,
            fecha_vigencia_desde: '2026-12-22', fecha_vigencia_hasta: null
        }
    } as unknown as Request;
}

function catalogos() {
    mock.method(CatEstadoUsuario, 'findOne', async () => ({ get: (field: string) => field === 'id' ? 1 : undefined }) as any);
    mock.method(CatRol, 'findOne', async () => ({ get: (field: string) => field === 'id' ? 4 : undefined }) as any);
    mock.method(Usuario, 'findOne', async () => null);
}

test('el alta devuelve usuario y rol, sin exponer el hash', async () => {
    catalogos();
    const transaction = { id: 'transaction' };
    let usuarioTransaction: unknown;
    let rolTransaction: unknown;
    mock.method(Usuario, 'create', async (values: any, options: any) => {
        usuarioTransaction = options.transaction;
        assert.equal(values.requiere_cambio_pass, true);
        assert.equal(values.creado_por, 7);
        return {
            get: () => 12,
            toJSON: () => ({ id: 12, cuenta: values.cuenta, contrasena_hash: values.contrasena_hash })
        } as any;
    });
    mock.method(UsuarioRol, 'create', async (values: any, options: any) => {
        rolTransaction = options.transaction;
        assert.equal(values.id_usuario, 12);
        assert.equal(values.id_rol, 4);
        return { id: 21 } as any;
    });
    mock.method(db_Connection_MySql, 'transaction', async (callback: any) => callback(transaction));

    const { result, res } = response();
    await postUsuario(request(), res);
    assert.equal(result.status, 201);
    assert.equal(result.body.data.id, 12);
    assert.equal(result.body.data.contrasena_hash, undefined);
    assert.equal(result.body.asignacion_rol.id, 21);
    assert.equal(usuarioTransaction, transaction);
    assert.equal(rolTransaction, transaction);
});

test('una asignación fallida impide responder con un alta exitosa', async () => {
    catalogos();
    mock.method(Usuario, 'create', async () => ({ get: () => 12 }) as any);
    mock.method(UsuarioRol, 'create', async () => { throw new Error('falló la asignación'); });
    let rolledBack = false;
    mock.method(db_Connection_MySql, 'transaction', async (callback: any) => {
        try { return await callback({}); }
        catch (error) { rolledBack = true; throw error; }
    });
    const originalError = console.error;
    console.error = () => {};
    try {
        const { result, res } = response();
        await postUsuario(request(), res);
        assert.equal(result.status, 500);
        assert.equal(rolledBack, true);
    } finally {
        console.error = originalError;
    }
});

test('un JWT válido sin rol administrador recibe 403', async () => {
    mock.method(Usuario, 'findByPk', async () => ({
        get: (field: string) => ({ activo: true, id_estado: 1, fecha_vigencia_desde: '2020-01-01' })[field as 'activo']
    }) as any);
    mock.method(CatEstadoUsuario, 'findByPk', async () => ({
        get: (field: string) => ({ codigo: 'ACTIVO', activo: true })[field as 'codigo']
    }) as any);
    mock.method(UsuarioRol, 'findAll', async () => [{ get: () => 4 }] as any);
    mock.method(CatRol, 'findOne', async () => null);

    const { result, res } = response();
    let nextCalled = false;
    await validarAdmin(request(), res, (() => { nextCalled = true; }) as NextFunction);
    assert.equal(result.status, 403);
    assert.equal(nextCalled, false);
});

test('un usuario sin permiso administrador solo consulta sus asignaciones', async () => {
    mock.method(Usuario, 'findByPk', async () => null);
    let filtro: any;
    mock.method(UsuarioRol, 'findAll', async (options: any) => {
        filtro = options;
        return [] as any;
    });
    const { result, res } = response();
    await getUsuarioRoles(request(), res);
    assert.equal(result.status, 200);
    assert.deepEqual(filtro, { where: { id_usuario: 7 } });
});
