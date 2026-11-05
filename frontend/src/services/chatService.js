/**
 * Service de chat isolé du composant UI : c'est le seul endroit à modifier
 * pour brancher plus tard un backend de conversation (ex. API Claude) à la
 * place du moteur local. Le composant ChatWidget n'a pas à changer tant que
 * sendMessage renvoie une Promise<{ text, links?, actions?, suggestions? }>.
 */
import { answer, welcomeSuggestions } from './assistant.js';

export function getQuickQuestions(lang) {
  return welcomeSuggestions(lang);
}

/**
 * @param {string} text  message du visiteur
 * @param {string} lang  langue active du site
 * @param {{ cartCount?: number }} ctx  contexte utile (ex. panier)
 */
export function sendMessage(text, lang, ctx = {}) {
  const reply = answer(text, lang, ctx);
  // petit délai pour un rendu naturel (indicateur « en train d'écrire »)
  const delay = Math.min(900, 350 + reply.text.length * 2);
  return new Promise((resolve) => {
    setTimeout(() => resolve(reply), delay);
  });
}
