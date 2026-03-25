// script.js

// getElementById
// Seleciona o elemento único pelo ID e altera o texto
document.getElementById('unico').innerText = "Achei o ID!";

// getElementsByClassName
// Seleciona todos os elementos com a classe 'bloco' e altera a cor do primeiro [0]
document.getElementsByClassName('bloco')[0].style.color = "blue";

// getElementsByTagName
// Seleciona todas as tags 'p' e altera o tamanho da fonte da primeira [0]
document.getElementsByTagName('p')[0].style.fontSize = "20px";

// querySelector
// Seleciona o PRIMEIRO elemento que encontrar com a classe '.bloco' e adiciona uma classe CSS
document.querySelector('.bloco').classList.add('destaque');

// querySelectorAll
// Seleciona TODOS os elementos com a classe '.bloco' e aplica uma borda em cada um usando forEach
document.querySelectorAll('.bloco').forEach(el => {
    el.style.border = "1px solid black";
});