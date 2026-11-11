import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import type { JsonObject } from 'swagger-ui-express';
import yaml from 'js-yaml'; // Asegúrate de tenerlo: npm install js-yaml

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const getSwaggerSpec = (): JsonObject => {
  const yamlFilePath = path.resolve(__dirname, '../../src/docs/swagger.yaml');
  const yamlSimeFilePath = path.resolve(__dirname, '../../src/docs/swagger_sime.yaml');

  try {
    // Documento base (usuarios, catálogos, formularios, auditoría, etc.)
    const fileContents = fs.readFileSync(yamlFilePath, 'utf8');
    const baseSpec = yaml.load(fileContents) as any;

    // Documento del módulo SIME (modelo_negocio y sus 26 tablas asociadas)
    let simeSpec: any = { paths: {}, components: { schemas: {} } };
    try {
      const simeContents = fs.readFileSync(yamlSimeFilePath, 'utf8');
      simeSpec = yaml.load(simeContents) as any;
    } catch (e) {
      console.warn('⚠️  swagger_sime.yaml no encontrado, se omite el módulo SIME de la documentación.');
    }

    // Merge de paths y schemas (SIME no pisa nada existente porque usa el prefijo /api/sime/*)
    const merged = {
      ...baseSpec,
      paths: {
        ...(baseSpec.paths || {}),
        ...(simeSpec.paths || {})
      },
      components: {
        ...(baseSpec.components || {}),
        schemas: {
          ...(baseSpec.components?.schemas || {}),
          ...(simeSpec.components?.schemas || {})
        }
      }
    };

    return merged as JsonObject;
  } catch (e) {
    console.error("❌ ERROR CRÍTICO: No se pudo cargar el archivo YAML:", e);
    return {} as JsonObject;
  }
};