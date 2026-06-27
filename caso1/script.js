let estudiantes = [

    {
        nombre: "Maria",
        apellidos: "Mora Perez",
        nota: 90
    },

    {
        nombre: "Pedro",
        apellidos: "Sibaja Lopez",
        nota: 60
    },

    {
        nombre: "Marco",
        apellidos: "Rojas Castro",
        nota: 78
    }

];

const formulario = document.getElementById("formulario");
const tabla = document.querySelector("#tabla tbody");
const mensaje = document.getElementById("mensaje");

mostrarTabla();
actualizarResumen();

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    let nombre = document.getElementById("nombre").value.trim();
    let apellidos = document.getElementById("apellidos").value.trim();
    let nota = Number(document.getElementById("nota").value);

    if (nombre == "" || apellidos == "" || document.getElementById("nota").value == "") {

        mensaje.textContent = "Todos los campos son obligatorios.";
        return;

    }

    if (nota < 0 || nota > 100) {

        mensaje.textContent = "La nota debe estar entre 0 y 100.";
        return;

    }

    mensaje.textContent = "";

    estudiantes.push({

        nombre: nombre,
        apellidos: apellidos,
        nota: nota

    });

    formulario.reset();

    mostrarTabla();

    actualizarResumen();

});

function mostrarTabla() {

    tabla.innerHTML = "";

    for (let i = 0; i < estudiantes.length; i++) {

        let fila = document.createElement("tr");

        let clase = "";

        if (estudiantes[i].nota >= 80) {

            clase = "verde";

        }

        else if (estudiantes[i].nota < 65) {

            clase = "rojo";

        }

        fila.innerHTML = `

        <td>${estudiantes[i].nombre}</td>
        <td>${estudiantes[i].apellidos}</td>
        <td class="${clase}">${estudiantes[i].nota}</td>

        `;

        tabla.appendChild(fila);

    }

}

function actualizarResumen() {

    let mayor = estudiantes[0];
    let menor = estudiantes[0];
    let suma = 0;

    for (let i = 0; i < estudiantes.length; i++) {

        suma += estudiantes[i].nota;

        if (estudiantes[i].nota > mayor.nota) {

            mayor = estudiantes[i];

        }

        if (estudiantes[i].nota < menor.nota) {

            menor = estudiantes[i];

        }

    }

    let promedio = suma / estudiantes.length;

    document.getElementById("mayor").textContent =
        "Mayor nota: " + mayor.nombre + " " + mayor.apellidos + " (" + mayor.nota + ")";

    document.getElementById("promedio").textContent =
        "Promedio: " + promedio.toFixed(2);

    document.getElementById("menor").textContent =
        "Menor nota: " + menor.nombre + " " + menor.apellidos + " (" + menor.nota + ")";

}
