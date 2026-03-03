const numeros = [1, 4, 7, 10, 13, 16];

let contadorPares = 0;

numeros.forEach((numero) => {
    if (numero % 2 === 0) {
        contadorPares++;
    }
});

document.getElementById("resultado").textContent =
`Quantidade de números pares: ${contadorPares}`;