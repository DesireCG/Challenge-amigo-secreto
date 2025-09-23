//array para almacenar los nombres
// funcion para agregar amigos
//implementar una funion para actualizar la lista de amigos
//implementar una funciòn para sortear los amigos

let nombresAmigos = [];

function agregarAmigo () {
    let nombre = document.getElementById ("amigo").value;
    if (nombre === "") {
        alert(`Por favor, escriba un nombre`);
        return;
    }

    console.log (nombresAmigos);
    nombresAmigos[nombresAmigos.length] = nombre;
    document.getElementById("amigo").value = "";

    let verAmigos = "";
    for(let i=0; i< nombresAmigos.length; i++){
        verAmigos = verAmigos+ + "<li>" + verAmigos[i] + "<li>";
    }

document.getElementById("agregarAmigo").innerHTML = verAmigos;
document.getElementById("resultado").innerHTML = "";
}

function sortearAmigo(){
    if(nombresAmigos.length === 0) {
        alert (`Porfavor, agregue mínimo 3 amigos`);
        return
    }

    let valorAleatorio = Math.floor (Math.random() * nombresAmigos.length);
    let amigoSorteado = verAmigos[amigoAleatorio];
    document.getElementById("resultado").innerHTML = `<li>${amigoSorteado}</li>`;
    nombresAmigos = [];
    document.getElementById("amigo").value = "";

}