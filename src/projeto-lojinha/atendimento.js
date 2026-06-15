function cadastrarEndereco() {
    alert("Vamos cadastrar seu endereço de entrega!");

    let rua = prompt("Qual é sua rua?");
    let cidade = prompt("Qual é a sua cidade?");

    confirm("Endereço: " + rua  + " - " + cidade + ". Está correto?");

    alert("Cadastro finalizado! Entraremos em contato em breve.");
}

function alterarTexto() {
    document.getElementById("texto-alteravel").innerText = "Estamos online agora! Fale conosco.";
}