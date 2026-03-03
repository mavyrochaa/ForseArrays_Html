const nomes = ["Ana", "João", "Carlos"];

const divMensagens = document.getElementById("mensagens");

nomes.forEach((nome) => {
    const mensagem = document.createElement("p");
    mensagem.textContent = `Olá, ${nome}! Seja bem-vinda(o)!`;
    divMensagens.appendChild(mensagem);
});