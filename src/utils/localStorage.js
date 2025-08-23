// src/utils/localStorage.js

// Este arquivo contém funções para nos ajudar a interagir com o localStorage do navegador.
// O localStorage é uma forma de guardar dados no navegador do usuário para que eles não se percam
// quando a página for recarregada.

/**
 * Função para buscar dados salvos no localStorage.
 * @param {string} key - A "chave" ou "nome" do dado que queremos buscar.
 * @returns {any | null} - Retorna o dado encontrado (já convertido de string para objeto) ou null se não encontrar nada.
 */
export const getLocalData = (key) => {
  // Primeiro, verificamos se estamos no ambiente do navegador (onde o 'window' existe).
  // Isso evita erros se o código for executado no servidor (durante o build do Next.js).
  if (typeof window !== 'undefined') {
    // Usamos o localStorage.getItem() para pegar o dado associado à chave.
    const data = localStorage.getItem(key);

    // O dado no localStorage é sempre uma string.
    // Se encontrarmos algum dado (se 'data' não for null ou undefined),
    // usamos JSON.parse() para transformá-lo de volta em um objeto ou valor JavaScript.
    if (data) {
      return JSON.parse(data);
    } else {
      // Se não houver nada com essa chave, retornamos null.
      return null;
    }
  }

  // Se não estivermos no navegador, simplesmente retornamos null.
  return null;
};

/**
 * Função para salvar dados no localStorage.
 * @param {string} key - A "chave" ou "nome" sob o qual queremos salvar o dado.
 * @param {any} value - O valor (geralmente um objeto ou array) que queremos guardar.
 */
export const setLocalData = (key, value) => {
  // Novamente, verificamos se estamos no ambiente do navegador.
  if (typeof window !== 'undefined') {
    // Antes de salvar, precisamos converter o valor (que pode ser um objeto) em uma string.
    // O localStorage só aceita strings. Usamos JSON.stringify() para isso.
    const stringifiedValue = JSON.stringify(value);

    // Usamos localStorage.setItem() para guardar o dado.
    localStorage.setItem(key, stringifiedValue);
  }
};
