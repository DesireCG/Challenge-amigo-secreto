//array para almacenar los nombres

let cajaAmigos = [];

// funcion para agregar amigos
function agregarAmigo() {

    let imputAmigo = document.getElementById('amigo');
    let nombreAmigo = imputAmigo.value.trim();

    if (nombreAmigo === "") {
        alert("Favor de escribir un nombre");
        return;
    }

    if (cajaAmigos.includes(nombreAmigo)) {
        alert(`Este nombre ya fue ingresado, favor de ingresar uno diferente`);
        return;
    }

    cajaAmigos.push(nombreAmigo);
    imputAmigo.value = "";
    actualizarLista ();

}

//implementar una funion para actualizar la lista de amigos
function actualizarLista(){
    let listaAmigos = document.getElementById ("listaAmigos");

    listaAmigos.innerHTML = "";

    for (let i = 0; i<cajaAmigos.length; i++) {
        let li = document.createElement ("li");
        li.textContent = cajaAmigos [i];
        listaAmigos.appendChild(li);
    }
}

//implementar una funciòn para sortear los amigos
function sortearAmigo() {

    if (cajaAmigos.length === 0) {
        alert ("Ingrese amigos para sortear (Mínimo 3)");
        return;
    }

    let amigoAleatorio = Math.floor(Math.random () * cajaAmigos.length);
    let amigoSecreto = cajaAmigos [amigoAleatorio];
    let resultadoAmigoSorteado = document.getElementById ("resultadoAmigoSorteado");
    resultadoAmigoSorteado.innerHTML = `Tu amigo secreto seleccionado es : <strong>${amigoSecreto}</strong>`;

}