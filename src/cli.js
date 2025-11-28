const inquirer = require('inquirer');
const chalk = require('chalk');

let tareas = [];

async function agregarTarea() {
  const respuesta = await inquirer.prompt([
    {
      type: 'input',
      name: 'tarea',
      message: 'Ingresa una nueva tarea:'
    }
  ]);

  tareas.push(respuesta.tarea);
  console.log(chalk.green('\nLista de tareas:'));
  tareas.forEach((t, i) => console.log(`${i + 1}. ${t}`));
}

agregarTarea();