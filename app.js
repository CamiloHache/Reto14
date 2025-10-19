// Importar módulos
import fs from 'fs/promises'; // fs con promesas para asincronismo
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

// Archivo donde se guardarán las tareas
const TAREAS_FILE = 'tareas.json';

// Función para leer tareas
async function leerTareas() {
  try {
    const data = await fs.readFile(TAREAS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // Si el archivo no existe, retornar arreglo vacío
    return [];
  }
}

// Función para guardar tareas
async function guardarTareas(tareas) {
  await fs.writeFile(TAREAS_FILE, JSON.stringify(tareas, null, 2));
}

// Comando "agregar"
yargs(hideBin(process.argv))
  .command(
    'agregar',
    'Agregar una nueva tarea',
    (yargs) => {
      return yargs.option('titulo', {
        describe: 'Título de la tarea',
        demandOption: true,
        type: 'string',
      });
    },
    async (argv) => {
      const tareas = await leerTareas();
      tareas.push({ titulo: argv.titulo });
      await guardarTareas(tareas);
      console.log(`✅ Tarea "${argv.titulo}" agregada correctamente.`);
    }
  )

  // Comando "eliminar"
  .command(
    'eliminar',
    'Eliminar una tarea por título',
    (yargs) => {
      return yargs.option('titulo', {
        describe: 'Título de la tarea a eliminar',
        demandOption: true,
        type: 'string',
      });
    },
    async (argv) => {
      let tareas = await leerTareas();
      const cantidadOriginal = tareas.length;
      tareas = tareas.filter((tarea) => tarea.titulo !== argv.titulo);

      if (tareas.length === cantidadOriginal) {
        console.log(`❌ No se encontró la tarea "${argv.titulo}".`);
      } else {
        await guardarTareas(tareas);
        console.log(`✅ Tarea "${argv.titulo}" eliminada correctamente.`);
      }
    }
  )

  // Comando "listar"
  .command(
    'listar',
    'Mostrar todas las tareas',
    () => {},
    async () => {
      const tareas = await leerTareas();
      if (tareas.length === 0) {
        console.log('No hay tareas.');
      } else {
        console.log('📋 Lista de tareas:');
        tareas.forEach((tarea, i) => console.log(`${i + 1}. ${tarea.titulo}`));
      }
    }
  )

  .demandCommand(1, 'Debes especificar un comando')
  .help()
  .argv;
