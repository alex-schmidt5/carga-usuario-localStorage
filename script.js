class Usuario {
    constructor(id, nombre, apellido, telefono, email, activo) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.telefono = telefono;
        this.email = email;
        this.activo = activo;
    }

    static items = [];

    static {
        const datosGuardados = localStorage.getItem("usuarios");
        if (datosGuardados) {
            Usuario.items = JSON.parse(datosGuardados);
        }
    }

    static guardarEnLocalStorage() {
        localStorage.setItem("usuarios", JSON.stringify(Usuario.items));
    }
}

const formulario = document.getElementById("formulario");
const tabla = document.getElementById("tabla");

mostrarTabla();

formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const telefono = document.getElementById("telefono").value;
    const email = document.getElementById("email").value;
    const activo = document.getElementById("activo").checked;

    const id = Usuario.items.length > 0 ? Usuario.items[Usuario.items.length - 1].id + 1 : 1;

    const nuevo = new Usuario(id, nombre, apellido, telefono, email, activo);

    Usuario.items.push(nuevo);
    Usuario.guardarEnLocalStorage();
    mostrarTabla();
    formulario.reset();
});

function mostrarTabla() {
    tabla.innerHTML = "";

    Usuario.items.forEach((u) => {
        const fila = `
            <tr>
                <td>${u.id}</td>
                <td>${u.nombre}</td>
                <td>${u.apellido}</td>
                <td>${u.telefono}</td>
                <td>${u.email}</td>
                <td>${u.activo ? "Sí" : "No"}</td>
            </tr>
        `;
        tabla.innerHTML += fila;
    });
}
