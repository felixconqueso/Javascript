const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Arreglo principal donde guardaremos los objetos de tipo tarea
let tareas = [];

function mostrarMenu() {
    console.log('\n==================================');
    console.log('       GESTOR DE TAREAS v2        ');
    console.log('==================================');
    console.log('1. Ver todas las tareas resumidas');
    console.log('2. Ver detalle de una tarea');
    console.log('3. Agregar una nueva tarea');
    console.log('4. Cambiar estado de una tarea');
    console.log('5. Salir');
    console.log('==================================');
    
    rl.question('Elige una opción (1-5): ', (opcion) => {
        manejarOpcion(opcion.trim());
    });
}

function manejarOpcion(opcion) {
    switch (opcion) {
        case '1':
            mostrarTareasResumidas();
            break;
        case '2':
            verDetalleTarea();
            break;
        case '3':
            agregarTarea();
            break;
        case '4':
            cambiarEstadoTarea();
            break;
        case '5':
            console.log('\nSaliendo del gestor de tareas. ¡Mucho éxito con la entrega!\n');
            rl.close();
            break;
        default:
            console.log('\n❌ Opción no válida. Por favor, intenta de nuevo.');
            mostrarMenu();
            break;
    }
}

// 1. Mostrar resumen de tareas
function mostrarTareasResumidas() {
    console.log('\n--- LISTA DE TAREAS ---');
    if (tareas.length === 0) {
        console.log('No hay tareas registradas.');
        mostrarMenu();
        return;
    }

    tareas.forEach((t, index) => {
        console.log(`${index + 1}. [${t.estado.toUpperCase()}] ${t.titulo}`);
    });
    mostrarMenu();
}

// 2. Ver detalle completo de una tarea específica
function verDetalleTarea() {
    if (tareas.length === 0) {
        console.log('\nNo hay tareas para ver en detalle.');
        mostrarMenu();
        return;
    }

    console.log('\n--- DETALLE DE TAREA ---');
    tareas.forEach((t, index) => {
        console.log(`${index + 1}. ${t.titulo}`);
    });

    rl.question('\nIngresa el número de la tarea que quieres inspeccionar: ', (numero) => {
        const indice = parseInt(numero) - 1;
        if (indice >= 0 && indice < tareas.length) {
            const t = tareas[indice];
            
            // Transformamos el número de dificultad en estrellas
            let estrellas = '⭐'; // Por defecto 1 (fácil)
            if (t.dificultad === 2) estrellas = '⭐⭐';
            if (t.dificultad === 3) estrellas = '⭐⭐⭐';

            console.log('\n----------------------------------------');
            console.log(`📌 Título: ${t.titulo}`);
            console.log(`📝 Descripción: ${t.descripcion}`);
            console.log(`📊 Estado: ${t.estado}`);
            console.log(`⏱️ Fecha de Creación: ${t.fechaCreacion.toLocaleString()}`);
            console.log(`⏳ Vencimiento: ${t.vencimiento ? t.vencimiento : 'Sin vencimiento'}`);
            console.log(`🎯 Dificultad: ${estrellas} (Nivel ${t.dificultad})`);
            console.log('----------------------------------------');
        } else {
            console.log('❌ Número de tarea inválido.');
        }
        mostrarMenu();
    });
}

// 3. Agregar una nueva tarea pidiendo los datos paso a paso (preguntas en cadena)
function agregarTarea() {
    console.log('\n--- NUEVA TAREA ---');
    rl.question('Título de la tarea: ', (titulo) => {
        if (!titulo.trim()) {
            console.log('❌ El título no puede estar vacío.');
            return mostrarMenu();
        }

        rl.question('Descripción (opcional, presiona Enter para omitir): ', (descripcion) => {
            rl.question('Fecha de vencimiento (Ej: 2026-09-20, o presiona Enter para omitir): ', (vencimiento) => {
                rl.question('Dificultad -> [1] Fácil, [2] Medio, [3] Difícil (Por defecto 1): ', (difInput) => {
                    
                    let dificultadNum = parseInt(difInput);
                    if (dificultadNum !== 2 && dificultadNum !== 3) {
                        dificultadNum = 1; // Por defecto fácil si ingresa otra cosa o lo deja vacío
                    }

                    // Creamos el objeto tarea con todos los requerimientos
                    const nuevaTareaObj = {
                        titulo: titulo.trim(),
                        descripcion: descripcion.trim() || 'Sin descripción',
                        estado: 'pendiente', // Por defecto inicia en pendiente
                        fechaCreacion: new Date(), // Fecha y hora actual del sistema
                        vencimiento: vencimiento.trim() || null,
                        dificultad: dificultadNum
                    };

                    tareas.push(nuevaTareaObj);
                    console.log('\n✅ ¡Tarea creada con éxito!');
                    mostrarMenu();
                });
            });
        });
    });
}

// 4. Cambiar el estado de una tarea
function cambiarEstadoTarea() {
    if (tareas.length === 0) {
        console.log('\nNo hay tareas para modificar.');
        mostrarMenu();
        return;
    }

    console.log('\n--- CAMBIAR ESTADO ---');
    tareas.forEach((t, index) => {
        console.log(`${index + 1}. ${t.titulo} (Actual: ${t.estado})`);
    });

    rl.question('\nElige el número de la tarea a modificar: ', (numero) => {
        const indice = parseInt(numero) - 1;
        if (indice >= 0 && indice < tareas.length) {
            console.log('\nElige el nuevo estado:');
            console.log('1. pendiente');
            console.log('2. en curso');
            console.log('3. terminada');
            console.log('4. cancelada');

            rl.question('Opción de estado (1-4): ', (opEstado) => {
                let nuevoEstado = '';
                switch (opEstado.trim()) {
                    case '1': nuevoEstado = 'pendiente'; break;
                    case '2': nuevoEstado = 'en curso'; break;
                    case '3': nuevoEstado = 'terminada'; break;
                    case '4': nuevoEstado = 'cancelada'; break;
                    default:
                        console.log('❌ Opción de estado inválida.');
                        mostrarMenu();
                        return;
                }

                tareas[indice].estado = nuevoEstado;
                console.log(`\n✅ Estado actualizado a: "${nuevoEstado}" con éxito.`);
                mostrarMenu();
            });
        } else {
            console.log('❌ Número de tarea inválido.');
            mostrarMenu();
        }
    });
}

// Iniciar aplicación
mostrarMenu();