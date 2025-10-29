let form = document.getElementById("form")
let claveCorrecta = "teamo" // Cambia esto por la clave que quieras

form.addEventListener("submit", function(e){
    e.preventDefault()
    
    let nombre = document.getElementById("nombre").value.trim()
    let clave = document.getElementById("clave").value.trim()
    
    // Validar que ambos campos tengan información
    if (nombre === "") {
        alert("Por favor, ingresa tu nombre 💕")
        return
    }
    
    if (clave === "") {
        alert("Por favor, ingresa la clave especial �")
        return
    }
    
    // Comparar la clave ingresada con la clave correcta (sin distinguir mayúsculas/minúsculas)
    if (clave.toLowerCase() === claveCorrecta.toLowerCase()) {
        // Redirigir a la página de éxito
        location.href = "final.html"
    } else {
        // Redirigir a la página de error
        location.href = "no.html"
    }
})