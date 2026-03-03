const btn = document.getElementById("btn");

btn.addEventListener("click", gerarQuadrados);

function gerarQuadrados() {
    const valor = document.getElementById("nvezes").value;
    const area = document.getElementById("areaQuadrados");

    area.innerHTML = ""; // limpa a tela

    for (let i = 1; i <= valor; i++) {
        const quadrado = document.createElement("div");
        quadrado.classList.add("quadrado");
        area.appendChild(quadrado);
    }
};