// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
document.addEventListener("DOMContentLoaded", () => {

    const lista = document.getElementById("listaAmigos");
    const result = document.getElementById("resultado");
    const input = document.getElementById("amigo");
    const btnAgregar = document.getElementById("agregarAmigo");
    const btnSortear = document.getElementById("btnSortear");

    const amigos = [];

    function agregarAmigo() {
        const nombre = input.value.trim();

        if (!nombre) {
            alert("Inserta un nombre válido y no vacío.");
            return;
        }

        amigos.push(nombre);
        mostrarAmigos();
        input.value = "";
    }

    function mostrarAmigos() {
        lista.innerHTML = "";
        amigos.forEach(nombre => {
            const li = document.createElement("li");
            li.textContent = nombre;
            lista.appendChild(li);
        });
    }

    function sortearAmigo(){
        const index = Math.floor(Math.random() * amigos.length);
        mostrarResultado(index);
    }

    function mostrarResultado(index){
        
        const li = document.createElement("li");
        
        lista.innerHTML = ""
        result.innerHTML = "";

        if(amigos.length === 0)
            li.textContent = `No hay amigos secretos, intenta insertar uno.`;
        else 
            li.textContent = `El amigo secreto es ${amigos[index]}`;
        
        result.appendChild(li);
        
    }

    btnAgregar.addEventListener("click", agregarAmigo);
    btnSortear.addEventListener("click", sortearAmigo);
});
