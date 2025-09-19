/*
    Autores: Glauber Almeida B. - Luis Henrique Nunes C. P.
    Turma: 2ºA DS               Data: 19/09/2025

    Exercício 16
    - Crie um programa que pegue uma palavra e verifique se ela é um palíndromo

*/

console.clear()

const prompt = require("prompt-sync")();

const palavra = prompt("Qual palavra deseja verificar se é palíndromo?: ")

console.log("=".repeat(50)+ "\n");

const inversa = palavra.split("").reverse().join("");

console.log(`A palavara escolhida ${palavra}, ao contrário fica ${inversa}\n`)

console.log("=" .repeat(50) + "\n");

if (palavra === inversa) {
    console.log("Sua Palavra é um palíndromo!\n")
}
else{
    console.log("Sua palavra não é um palíndromo.\n")
}

console.log("=".repeat(50)+ "\n");

console.log("Obrigado pela preferência!")


