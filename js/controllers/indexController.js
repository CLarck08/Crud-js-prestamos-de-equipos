import {getPrestamo,getPrestamos, createPrestamo, deletePrestamo, updatePrestamo  } from "../services/prestamosService.js";



const tablaPrestamos = document.getElementById("tablaPrestamos");

const idPrestamo = document.getElementById("idPrestamos");//campo oculto

const solicitantePrestamo = document.getElementById("txtSolicitante");
const equipoPrestamo = document.getElementById("txtEquipo");
const fechaPrestamo = document.getElementById("txtFecha");
const estadoPrestamo = document.getElementById("txtEstado");
const btnGuardar = document.getElementById("btnGuardar");
const btnCancelar = document.getElementById("btnCancelar");
const formPrestamos = document.getElementById("formPrestamos")


async function cargarPrestamos() {
    try {
        
        const prestamos = await getPrestamos();

   
        tablaPrestamos.innerHTML = "";

  
        prestamos.forEach((prestamo) => {
            tablaPrestamos.innerHTML += `
        <tr>
            <td>${prestamo.id}</td>
            <td>${prestamo.solicitante}</td>
            <td>${prestamo.equipo}</td>
            <td>${prestamo.fechaPrestamo}</td>
            <td>${prestamo.estado}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="borrarPrestamo(${prestamo.id})">Eliminar 🗑️</button>
                <button class="btn btn-secondary btn-sm" onclick="colocarDatosFormulario(${prestamo.id})">Editar ✏️</button>
            </td>
        </tr>
        `;
        });
    }
    catch (error) {
         alert("No se pudieron cargar los datos: " + error);
  
    }
}


document.addEventListener("DOMContentLoaded", cargarPrestamos());

formPrestamos.addEventListener("submit", async function (e) {
    e.preventDefault();

    const id = idPrestamo.value.trim();
    const solicitante = txtSolicitante.value.trim();
    const equipo = txtEquipo.value.trim();
    const fechaPrestamo = txtFecha.value.trim();
    const estado = txtEstado.value.trim();
    
    if (solicitante == "" || equipo == "" || fechaPrestamo == "" || estado == "") {
        alert("Debes llenar todos los campos");
    }

    const prestamo = {
        solicitante: solicitante,
        equipo: equipo,
        fechaPrestamo: fechaPrestamo,
        estado: estado
    };

    try {
        if (id != "") {
            await updatePrestamo(id, prestamo);
           alert("Se ha actualizado el registro")
        }
        else {
             await createPrestamo(prestamo); 
        alert("El registro fue creado satisfactoriamente");
        }
    } catch (error) {
        alert("El prestamo no pudo ser creado: "+error)
    }

    limpiarFormulario();

    await cargarPrestamos();
});

function limpiarFormulario() {
    formPrestamos.reset();
    idPrestamo.value = "";

    btnGuardar.textContent = "Guardar";
    btnCancelar.classList.add("d-none");
}

btnCancelar.addEventListener('click', limpiarFormulario);




async function borrarPrestamo(id) {
    const confirmar = confirm("¿Desea eliminar este prestamo?");

    if (!confirmar) {
        return;
    }

    try {
        await deletePrestamo(id);
        alert("Registro eliminado exitosamente"); 
        limpiarFormulario();
        await cargarPrestamos();
    }
    catch (error) {
        alert("No se pudo eliminar al prestamo : " + error);
    }
}


async function colocarDatosFormulario(id) {
    try {
    
        const prestamo = await getPrestamo(id);

        idPrestamo.value = prestamo.id;
        txtSolicitante.value = prestamo.solicitante;
        txtEquipo.value = prestamo.equipo;
        txtFecha.value = prestamo.fechaPrestamo;
        txtEstado.value = prestamo.estado;

        btnGuardar.textContent = "Actualizar";
        btnCancelar.classList.remove("d-none");
    } catch (error) {
         alert("No se pudo cargar el prestamo"+error)
        console.error(error);
    }
}

window.borrarPrestamo = borrarPrestamo;
window.colocarDatosFormulario = colocarDatosFormulario;