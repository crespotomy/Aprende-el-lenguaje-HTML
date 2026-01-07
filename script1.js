function ingresar() {
    const nombre = document.getElementById("nombre").value.trim();
    const error = document.getElementById("error");

    if (nombre === "") {
        error.textContent = "Ingresa tu nombre";
        return;
    }

    document.getElementById("login").style.display = "none";
    document.getElementById("contenido").style.display = "block";

    const saludo = document.getElementById("saludo");
    if (saludo) saludo.textContent = "Bienvenido/a, " + nombre;
}
