
const loginBtn = document.querySelector(".btn-login");
loginBtn.addEventListener("click", function() {
    if (this.innerText === "Iniciar sesión") {
        this.innerText = "Cerrar sesión";
    } else {
        this.innerText = "Iniciar sesión";
    }
});


const addDefinitionBtn = document.querySelector(".btn-add-definition");
addDefinitionBtn.addEventListener("click", function() {
    this.style.display = "none";
});

const likeButtons = document.querySelectorAll(".btn-like-pet");
likeButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {

        let cantidadActual = parseInt(this.innerText);
        this.innerText = (cantidadActual + 1) + " me gusta";

        
        const tarjeta = this.closest(".tarjeta-mascota");
        const nombreMascota = tarjeta.querySelector("h2").innerText;
        alert(`${nombreMascota} was liked`);
    });
});
