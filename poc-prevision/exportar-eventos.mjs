// ============================================
// EXPORTAR-EVENTOS.MJS — vuelca la tabla evento a un CSV
//
// Para la parte del cuaderno de Colab que trabaja con los datos reales.
// Colab no puede conectarse a la base del proyecto, que vive en localhost,
// y exponer MySQL a internet para salvar eso seria mala idea y ademas
// innecesario: son unas pocas decenas de filas.
//
//   node poc-prevision/exportar-eventos.mjs
//
// Deja un eventos.csv junto al cuaderno. Se sube a Colab con su panel de
// archivos.
//
// NO exporta nada que identifique a una persona, porque la tabla no lo
// guarda: ni IP, ni identificador de dispositivo, ni agente de usuario. Es
// una decision del diseño original y conviene que siga asi.
// ============================================

import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));
// Este componente vive en la raiz del repositorio, un nivel por debajo.
const RAIZ = join(AQUI, '..');

const desdeBack = createRequire(join(RAIZ, 'backend', 'package.json'));
const mysql = desdeBack('mysql2/promise');

desdeBack('dotenv').config({ path: join(RAIZ, 'backend', '.env'), quiet: true });

const SALIDA = join(AQUI, 'eventos.csv');

/** Un valor listo para un CSV: entrecomillado si hace falta. */
function campo(valor) {
  const s = valor === null || valor === undefined ? '' : String(valor);

  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

const bd = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

const [filas] = await bd.execute(`
  SELECT DATE_FORMAT(e.fecha, '%Y-%m-%d %H:%i:%s') AS fecha,
         e.tipo,
         e.id_perfil,
         p.nombre_negocio AS negocio,
         e.id_enlace
  FROM evento e
  JOIN perfil_empresarial p ON p.id_perfil = e.id_perfil
  ORDER BY e.fecha
`);

const cabecera = ['fecha', 'tipo', 'id_perfil', 'negocio', 'id_enlace'];

const csv = [
  cabecera.join(','),
  ...filas.map((f) => cabecera.map((c) => campo(f[c])).join(','))
].join('\n');

writeFileSync(SALIDA, `${csv}\n`, 'utf8');

const negocios = new Set(filas.map((f) => f.negocio)).size;
const dias = new Set(filas.map((f) => f.fecha.slice(0, 10))).size;

console.log(`\nExportado: ${SALIDA}`);
console.log(`  ${filas.length} eventos · ${negocios} negocios · ${dias} días distintos`);

if (filas.length) {
  console.log(`  del ${filas[0].fecha.slice(0, 10)} al ${filas.at(-1).fecha.slice(0, 10)}`);
}

console.log('\nSúbelo a Colab con el panel de archivos, junto al cuaderno.\n');

await bd.end();
