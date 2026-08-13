const API_URL = "https://retoolapi.dev/gxb0Sr/data"


export async function getPrestamos() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
           console.error("Error al obtener los datos");
            throw new Error("Error al obtener los datos");
            return;
        }

        const prestamos = await respuesta.json();
        return prestamos;

    } catch (error) {
        alert("Hubo un error al obtener los prestamos : " + error);
        throw error;
    }
}

export async function getPrestamo(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`);
      
    if(!respuesta.ok){
        throw new Error("Error al obtener el prestamo"+respuesta.statusText)
    }

    const prestamo= await respuesta.json();
    return prestamo;

    } catch (error) {
       console.error("error al obtener el prestamo: "+error);
    }
}


export async function createPrestamo(prestamo) {
    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(prestamo)
        });

        if (!respuesta.ok) {
            throw new Error("Error al crear el registro del prestamo: "+respuesta.status+ "");
        }

        const nuevoPrestamo = await respuesta.json();

        return nuevoPrestamo;

    } catch (error) {
       alert("Hubo un error al crear el registro: " + error);
        throw error;
    }
}


export async function updatePrestamo(id, prestamo) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(prestamo)
        });

        if (!respuesta.ok) {
            throw new Error("Error al actualizar el prestamo: " + respuesta.statusText);

        }

        const prestamoActualizado = await respuesta.json();

        return prestamoActualizado;

    } catch (error) {
        console.error("error al actualizar el prestamo"+error);
        throw error;
    }
}


export async function deletePrestamo(id) {
    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("Error al eliminar el prestamo");
        }

        return true;
    }
    catch (error) {
        console.error("Error al eliminar el prestamo: " + error);
        throw error;
    }
}