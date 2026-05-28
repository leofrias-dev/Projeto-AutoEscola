//Mensagem de boas-vindas personalizada
alert("Boas vindas ao sistema da Auto Escola GitHub!");

let nome;  
let idade;

while (true) {
    nome = prompt("Por favor, digite seu nome:");
    idade = parseInt(prompt("Por favor, digite sua idade:"));

    if (!isNaN(idade) && nome !== null && nome.trim() !== "" && isNaN(Number(nome))) {
        break; // Sai do loop se a idade for um número válido e o nome não for vazio nem um número
    }

    alert("Entrada inválida. Por favor, digite um nome válido e uma idade numérica.");
}

// Verifica se o usuário tem idade suficiente para tirar a habilitação
if (idade >= 18) {
    alert(`Pode tirar a habilitação, ${nome}!`);
} else {
        let anosFaltando = 18 - idade;
        alert(`Desculpe, ${nome}, você ainda não tem idade suficiente. Faltam ${anosFaltando} anos.`);
}
