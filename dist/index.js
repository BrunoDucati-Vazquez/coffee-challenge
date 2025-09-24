"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
/**
 * Função assíncrona para buscar dados de café de uma URL.
 * Ela lida com a requisição de rede, analisa a resposta JSON e então
 * cria e renderiza dinamicamente os cartões de café na página.
 */
function fetchAndRenderCoffeeData() {
    return __awaiter(this, void 0, void 0, function* () {
        const url = 'https://raw.githubusercontent.com/devchallenges-io/curriculum/refs/heads/main/4-frontend-libaries/challenges/group_1/data/simple-coffee-listing-data.json';
        const coffeeContainer = document.getElementById('coffee-container');
        if (!coffeeContainer) {
            console.error("Elemento com ID 'coffee-container' não foi encontrado.");
            return;
        }
        // Limpa qualquer conteúdo existente no container
        coffeeContainer.innerHTML = '';
        try {
            const response = yield fetch(url);
            const coffeeData = yield response.json();
            // Itera sobre os dados buscados e cria um cartão para cada item
            coffeeData.forEach((coffee) => {
                const cardHtml = createCoffeeCard(coffee);
                coffeeContainer.innerHTML += cardHtml;
            });
        }
        catch (error) {
            window.location.href = "http://127.0.0.1:5500/pages/notfound.html";
        }
    });
}
/**
 * Cria uma string HTML para um único cartão de café com base em um objeto de café.
 * @param {Coffee} coffee O objeto de dados do café.
 * @returns {string} A string HTML para o cartão de café.
 */
function createCoffeeCard(coffee) {
    const { popular, available, rating, votes, name, image, price } = coffee;
    // Gera ícones de estrela (estrelas cheias e estrelas vazias)
    const starIcons = rating !== null ? '★'.repeat(Math.round(rating)) + '☆'.repeat(5 - Math.round(rating)) : '';
    const ratingHtml = rating !== null ?
        `<div class="flex items-center text-yellow-400">
            <span class="font-bold">${rating}</span>
            <div class="flex ml-1">${starIcons.split('').map(star => `<span class="text-yellow-400">${star}</span>`).join('')}</div>
            <span class="text-sm text-gray-400 ml-1">(${votes} votos)</span>
        </div>` :
        `<span class="text-sm text-gray-400">Sem avaliação ainda</span>`;
    // HTML para um único cartão de café
    return `
        <div class="relative bg-gray-800 rounded-xl p-4 shadow-lg text-left coffe-card">
            <img src="${image}" alt="${name}" class="rounded-lg w-full h-48 object-cover mb-4" onerror="this.onerror=null;this.src='https://placehold.co/400x300/374151/FFFFFF?text=Imagem+N%C3%A3o+Encontrada';">
            ${popular ? `<span class="absolute top-6 left-6 bg-yellow-500 text-gray-900 text-xs font-semibold px-2 py-1 rounded-full">Popular</span>` : ''}
            <div class="flex justify-between items-center mb-2">
                <h2 class="text-lg font-bold">${name}</h2>
                <span class="bg-gray-700 text-green-400 px-2 py-1 rounded-full text-sm font-semibold">${price}</span>
            </div>
            <div class="flex justify-between items-center">
                ${ratingHtml}
                ${!available ? `<span class="text-sm text-red-400 font-semibold">Esgotado</span>` : ''}
            </div>
        </div>
    `;
}
// Chama a função para começar a buscar e renderizar os dados quando a página carrega.
document.addEventListener('DOMContentLoaded', fetchAndRenderCoffeeData);
