import express from 'express';
import type { Application } from 'express';
import cors from 'cors';
import { db_Connection_MySql } from '../../Database/configDB.js';
import { fechaEcuador } from '../../helpers/fechaActual.js';
import fileUpload from 'express-fileupload';
import swaggerUi from 'swagger-ui-express';
import { getSwaggerSpec } from '../../config/swaggerConfig.js';




import RouterUsuarios from '../../routes/UsuarioRoutes/usuariosRoutes.js';
import RouterCat_estado_usuario from '../../routes/UsuarioRoutes/cat_estado_usuario_routes.js';
import RouterCatArea from '../../routes/CatRoutes/cat_area_asistencia_routes.js';
import RouterEstadoCivil from '../../routes/CatRoutes/cat_estado_civil.routes.js';
import RouterEstadoEmprendedor from '../../routes/CatRoutes/cat_estado_emprendedor_routes.js';
import RouterEtnia from '../../routes/CatRoutes/cat_etnia_routes.js';
import RouterCatRol from '../../routes/CatRoutes/cat_rol_routes.js';
import RouterCatGenero from '../../routes/CatRoutes/cat_genero_routes.js';
import RouterRangoEdad from '../../routes/CatRoutes/cat_rango_edad_routes.js';
import RouterCatOcupacion from '../../routes/CatRoutes/cat_ocupacion_routes.js';
import RouterCatNivelEstudios from '../../routes/CatRoutes/cat_nivel_estudios_routes.js';
import RouterCatNivelIngresos from '../../routes/CatRoutes/cat_nivel_ingresos_routes.js';
import RouterCatInfraestructura from '../../routes/CatRoutes/cat_infraestructura_routes.js';
import RouterCatSectorEmprendimiento from '../../routes/CatRoutes/cat_sector_emprendimiento_routes.js';
import RouterCatSituacionEmprendedor from '../../routes/CatRoutes/cat_situacion_emprendedor_routes.js';
import RouterCatTemaAsistencia from '../../routes/CatRoutes/cat_tema_asistencia_routes.js';
import RouterCatTipoDiscapacidad from '../../routes/CatRoutes/cat_tipo_discapacidad_routes.js';
import RouterCatTipoOferta from '../../routes/CatRoutes/cat_tipo_oferta_routes.js';
import routerEmprendedor from '../../routes/EmprendedorRoutes/emprendedor_routes.js';
import RouterFormularioAsistRequerimiento from '../../routes/Formularios_routes/formulario_asist_requerimiento.js';
import routerFormularioRefInfraestructura from '../../routes/Formularios_routes/formulario_ref_infraestructura_routes.js';
import routerFormularioRefSector from '../../routes/Formularios_routes/formulario_ref_sector_routes.js';
import routerFormLogEstado from '../../routes/Formularios_routes/formulario_log_estado_routes.js';
import Routerformulario_asistencia_tecnica from '../../routes/Formularios_routes/formulario_asistencia_tecnica_routes.js';
import routerUsuarioRol from '../../routes/UsuarioRoutes/usuario_rol_routes.js';
import routerPerfilUsuario from '../../routes/UsuarioRoutes/perfil_usuario_routes.js';
import routerAuditoria from '../../routes/AuditoriaRoutes/auditoria_acceso_routes.js';
import routerFormularioReferenciaGeneral from '../../routes/Formularios_routes/formulario_referencia_general_routes.js';
import routerRolRutaAcceso from '../../routes/UsuarioRoutes/rol_ruta_acceso_routes.js';
import routerLogin from '../../routes/UsuarioRoutes/loginRoutes.js';


import router_cat_grupo_seccion from '../../routes/CatRoutesNuevos/cat_grupo_seccion_routes.js';
import router_cat_bloque_canvas from '../../routes/CatRoutesNuevos/cat_bloque_canvas_routes.js';
import router_cat_cuadrante_foda from '../../routes/CatRoutesNuevos/cat_cuadrante_foda_routes.js';
import router_cat_categoria_insumo from '../../routes/CatRoutesNuevos/cat_categoria_insumo_routes.js';
import router_cat_categoria_inversion from '../../routes/CatRoutesNuevos/cat_categoria_inversion_routes.js';
import router_cat_unidad_medida from '../../routes/CatRoutesNuevos/cat_unidad_medida_routes.js';
import router_cat_tipo_servicio_fijo from '../../routes/CatRoutesNuevos/cat_tipo_servicio_fijo_routes.js';
import router_cat_estado_modelo from '../../routes/CatRoutesNuevos/cat_estado_modelo_routes.js';
import router_modelo_negocio from '../../routes/ModeloDeNegocioRoutes/modelo_negocio_routes.js';
import router_mn_introduccion from '../../routes/ModeloDeNegocioRoutes/mn_introduccion_routes.js';
import router_mn_contexto from '../../routes/ModeloDeNegocioRoutes/mn_contexto_routes.js';
import router_mn_objetivo_especifico from '../../routes/ModeloDeNegocioRoutes/mn_objetivo_especifico_routes.js';
import router_mn_conclusiones from '../../routes/ModeloDeNegocioRoutes/mn_conclusiones_routes.js';
import router_mn_canvas from '../../routes/ModeloDeNegocioRoutes/mn_canvas_routes.js';
import router_mn_foda from '../../routes/ModeloDeNegocioRoutes/mn_foda_routes.js';
import router_mn_propuesta_valor from '../../routes/ModeloDeNegocioRoutes/mn_propuesta_valor_routes.js';
import router_mn_propuesta_producto from '../../routes/ModeloDeNegocioRoutes/mn_propuesta_producto_routes.js';
import router_mn_fuente_ingreso from '../../routes/ModeloDeNegocioRoutes/mn_fuente_ingreso_routes.js';
import router_mn_portafolio_producto from '../../routes/ModeloDeNegocioRoutes/mn_portafolio_producto_routes.js';
import router_mn_clientes_canales from '../../routes/ModeloDeNegocioRoutes/mn_clientes_canales_routes.js';
import router_mn_recursos_actividades from '../../routes/ModeloDeNegocioRoutes/mn_recursos_actividades_routes.js';
import router_mn_costo_variable from '../../routes/ModeloDeNegocioRoutes/mn_costo_variable_routes.js';
import router_mn_costo_fijo from '../../routes/ModeloDeNegocioRoutes/mn_costo_fijo_routes.js';
import router_mn_inversion_inicial from '../../routes/ModeloDeNegocioRoutes/mn_inversion_inicial_routes.js';
import router_mn_proyeccion_supuestos from '../../routes/ModeloDeNegocioRoutes/mn_proyeccion_supuestos_routes.js';
import router_mn_progreso_modelo from '../../routes/ModeloDeNegocioRoutes/mn_progreso_modelo_routes.js';
import router_modelo_log_estado from '../../routes/ModeloDeNegocioRoutes/modelo_log_estado_routes.js';



class Server{
    private app: Application;
    private port: string;
    private apiPaths={

        usuarios:'/api/usuarios',
        cat_estado_usuario:'/api/catestadousuario',
        cat_area_asistencia:'/api/catareaasistencia',
        cat_estado_civil:'/api/catestadocivil',
        cat_estado_emprendedor:'/api/catestadoemprendedor',
        cat_etnia:'/api/catetnia',
        cat_rol:'/api/catrol',
        cat_genero:'/api/catgenero',
        cat_rango_edad:'/api/catrangoedad',
        cat_ocupacion:'/api/catocupacion',
        cat_nivel_estudios:'/api/catnivelestudios',
        cat_nivel_ingresos:'/api/catnivelingresos',
        cat_infraestructura:'/api/catinfraestructura',
        cat_sector_emprendimiento:'/api/catsectoremprendimiento',
        cat_situacion_emprendedor:'/api/catsituacionemprendedor',
        cat_tema_asistencia:'/api/cattemaasistencia',
        cat_tipo_discapacidad:'/api/cattipodiscapacidad',
        cat_tipo_oferta:'/api/cattipooferta',
        emprendedor:'/api/emprendedor',
        formulario_asist_requerimiento:'/api/formularioasistrequerimiento',
        formulario_Ref_Infraestructura:'/api/formulariorefinfraestructura',
        formularioRefSector:'/api/formulariorefsector',
        FormulariosReferenciaGeneral:'/api/formulariosreferenciageneral',
        formulario_log_estado:'/api/formulariologestado',
        formulario_asistencia_tecnica:'/api/formularioasistenciatecnica',
        usuario_rol:'/api/usuariorol',
        perfil_usuario:'/api/perfilusuario',
        auditoria_acceso:'/api/routerauditoria',
        rolrutaacceso:'/api/rolrutaacceso',
        login:'/api/loginvinculacion',

                // ---- Módulo SIME ----
        cat_grupo_seccion:'/api/sime/catgruposeccion',
        cat_bloque_canvas:'/api/sime/catbloquecanvas',
        cat_cuadrante_foda:'/api/sime/catcuadrantefoda',
        cat_categoria_insumo:'/api/sime/catcategoriainsumo',
        cat_categoria_inversion:'/api/sime/catcategoriainversion',
        cat_unidad_medida:'/api/sime/catunidadmedida',
        cat_tipo_servicio_fijo:'/api/sime/cattiposerviciofijo',
        cat_estado_modelo:'/api/sime/catestadomodelo',
        modelo_negocio:'/api/sime/modelonegocio',
        mn_introduccion:'/api/sime/mnintroduccion',
        mn_contexto:'/api/sime/mncontexto',
        mn_objetivo_especifico:'/api/sime/mnobjetivoespecifico',
        mn_conclusiones:'/api/sime/mnconclusiones',
        mn_canvas:'/api/sime/mncanvas',
        mn_foda:'/api/sime/mnfoda',
        mn_propuesta_valor:'/api/sime/mnpropuestavalor',
        mn_propuesta_producto:'/api/sime/mnpropuestaproducto',
        mn_fuente_ingreso:'/api/sime/mnfuenteingreso',
        mn_portafolio_producto:'/api/sime/mnportafolioproducto',
        mn_clientes_canales:'/api/sime/mnclientescanales',
        mn_recursos_actividades:'/api/sime/mnrecursosactividades',
        mn_costo_variable:'/api/sime/mncostovariable',
        mn_costo_fijo:'/api/sime/mncostofijo',
        mn_inversion_inicial:'/api/sime/mninversioninicial',
        mn_proyeccion_supuestos:'/api/sime/mnproyeccionsupuestos',
        mn_progreso_modelo:'/api/sime/mnprogresomodelo',
        modelo_log_estado:'/api/sime/modelologestado'
    };


    constructor(){
        this.app=express();
        this.port=process.env.PORT || '6000';
        this.conectarDBMysql();
        //this.conectarDBMysql2();
        this.middlewares();
        this.routes();
        //this.conectarDBMysql2();
    }


  //Funcion de conexion a base de datos Mysql
           async conectarDBMysql(){
            try {
                await db_Connection_MySql.authenticate();
                console.log('Data Base Online  MYSQL', fechaEcuador());
            } catch (e ) {
                throw new Error(String(e));
            }
        }  

          middlewares() {
                //CORS
                //this.app.use(cors())
                 this.app.use(cors({
                    origin: '*', // o reemplaza '*' con 'http://localhost:3000' si usas React localmente
                   methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],

                    allowedHeaders: ['Content-Type', 'Authorization', 'token-vinculacion'],
                    credentials: true
                }));

                 // Headers para Google Sign-In - MÁS PERMISIVO
                this.app.use((req, res, next) => {
                    res.removeHeader('Cross-Origin-Opener-Policy');
                    res.removeHeader('Cross-Origin-Embedder-Policy');
                    res.setHeader("Cross-Origin-Opener-Policy", "same-origin-allow-popups");
                    next();
                });

                    
                this.app.use(express.json());
                this.app.use(express.urlencoded({ extended: true }));
             // this.app.use(express.static('public'));

                //Fileupload - carga de archivos
                this.app.use(fileUpload({
                    limits: { fileSize: 480 * 640 },
                    useTempFiles : false,
                    tempFileDir : '/tmp/', 
                    createParentPath: true
                }));

            


        }

    routes(){
            this.app.use(this.apiPaths.usuarios, RouterUsuarios);
            this.app.use(this.apiPaths.cat_estado_usuario, RouterCat_estado_usuario);
            this.app.use(this.apiPaths.cat_area_asistencia, RouterCatArea);
            this.app.use(this.apiPaths.cat_estado_civil, RouterEstadoCivil);
            this.app.use(this.apiPaths.cat_estado_emprendedor, RouterEstadoEmprendedor);
            this.app.use(this.apiPaths.cat_etnia, RouterEtnia);
            this.app.use(this.apiPaths.cat_rol, RouterCatRol);
            this.app.use(this.apiPaths.cat_genero, RouterCatGenero);
            this.app.use(this.apiPaths.cat_rango_edad, RouterRangoEdad);
            this.app.use(this.apiPaths.cat_ocupacion, RouterCatOcupacion);
            this.app.use(this.apiPaths.cat_nivel_estudios, RouterCatNivelEstudios);
            this.app.use(this.apiPaths.cat_nivel_ingresos, RouterCatNivelIngresos);
            this.app.use(this.apiPaths.cat_infraestructura, RouterCatInfraestructura);
            this.app.use(this.apiPaths.cat_sector_emprendimiento, RouterCatSectorEmprendimiento);
            this.app.use(this.apiPaths.cat_situacion_emprendedor, RouterCatSituacionEmprendedor);
            this.app.use(this.apiPaths.cat_tema_asistencia, RouterCatTemaAsistencia);
            this.app.use(this.apiPaths.cat_tipo_discapacidad, RouterCatTipoDiscapacidad);
            this.app.use(this.apiPaths.cat_tipo_oferta, RouterCatTipoOferta);
            this.app.use(this.apiPaths.emprendedor, routerEmprendedor);
            this.app.use(this.apiPaths.formulario_asist_requerimiento, RouterFormularioAsistRequerimiento);
            this.app.use(this.apiPaths.formulario_Ref_Infraestructura, routerFormularioRefInfraestructura);
            this.app.use(this.apiPaths.formularioRefSector, routerFormularioRefSector);
            this.app.use(this.apiPaths.FormulariosReferenciaGeneral, routerFormularioReferenciaGeneral);
            this.app.use(this.apiPaths.formulario_log_estado, routerFormLogEstado);
            this.app.use(this.apiPaths.formulario_asistencia_tecnica, Routerformulario_asistencia_tecnica);
            this.app.use(this.apiPaths.usuario_rol, routerUsuarioRol);
            this.app.use(this.apiPaths.perfil_usuario,routerPerfilUsuario);
            this.app.use(this.apiPaths.auditoria_acceso,routerAuditoria);
            this.app.use(this.apiPaths.rolrutaacceso,routerRolRutaAcceso);
            this.app.use(this.apiPaths.login,routerLogin);
            
              // ---- Módulo SIME ----
            this.app.use(this.apiPaths.cat_grupo_seccion, router_cat_grupo_seccion);
            this.app.use(this.apiPaths.cat_bloque_canvas, router_cat_bloque_canvas);
            this.app.use(this.apiPaths.cat_cuadrante_foda, router_cat_cuadrante_foda);
            this.app.use(this.apiPaths.cat_categoria_insumo, router_cat_categoria_insumo);
            this.app.use(this.apiPaths.cat_categoria_inversion, router_cat_categoria_inversion);
            this.app.use(this.apiPaths.cat_unidad_medida, router_cat_unidad_medida);
            this.app.use(this.apiPaths.cat_tipo_servicio_fijo, router_cat_tipo_servicio_fijo);
            this.app.use(this.apiPaths.cat_estado_modelo, router_cat_estado_modelo);
            this.app.use(this.apiPaths.modelo_negocio, router_modelo_negocio);
            this.app.use(this.apiPaths.mn_introduccion, router_mn_introduccion);
            this.app.use(this.apiPaths.mn_contexto, router_mn_contexto);
            this.app.use(this.apiPaths.mn_objetivo_especifico, router_mn_objetivo_especifico);
            this.app.use(this.apiPaths.mn_conclusiones, router_mn_conclusiones);
            this.app.use(this.apiPaths.mn_canvas, router_mn_canvas);
            this.app.use(this.apiPaths.mn_foda, router_mn_foda);
            this.app.use(this.apiPaths.mn_propuesta_valor, router_mn_propuesta_valor);
            this.app.use(this.apiPaths.mn_propuesta_producto, router_mn_propuesta_producto);
            this.app.use(this.apiPaths.mn_fuente_ingreso, router_mn_fuente_ingreso);
            this.app.use(this.apiPaths.mn_portafolio_producto, router_mn_portafolio_producto);
            this.app.use(this.apiPaths.mn_clientes_canales, router_mn_clientes_canales);
            this.app.use(this.apiPaths.mn_recursos_actividades, router_mn_recursos_actividades);
            this.app.use(this.apiPaths.mn_costo_variable, router_mn_costo_variable);
            this.app.use(this.apiPaths.mn_costo_fijo, router_mn_costo_fijo);
            this.app.use(this.apiPaths.mn_inversion_inicial, router_mn_inversion_inicial);
            this.app.use(this.apiPaths.mn_proyeccion_supuestos, router_mn_proyeccion_supuestos);
            this.app.use(this.apiPaths.mn_progreso_modelo, router_mn_progreso_modelo);
            this.app.use(this.apiPaths.modelo_log_estado, router_modelo_log_estado);
            

            this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(getSwaggerSpec()));


            
            
    }

       

    listen(){
        this.app.listen(this.port,()=>{
            console.log(`Servidor corriendo en puerto.. ${this.port}`);
        });     
    }

}

export default Server;