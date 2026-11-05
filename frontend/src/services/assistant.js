/**
 * Assistant ZENER — moteur de réponses local.
 *
 * Répond aux questions des visiteurs à partir des contenus RÉELS du site :
 * FAQ, coordonnées, horaires, siège/stations, produits et prix, offres
 * d'emploi, actualités, services, commande/livraison/paiement…
 * Rien n'est inventé : chaque réponse est construite depuis les données
 * (src/data/*) et les traductions (src/locales/*).
 *
 * Fonctionnement :
 *  1. le message est normalisé (minuscules, sans accents ni ponctuation) ;
 *  2. chaque "intention" a des mots-clés FR / EN / PT et reçoit un score ;
 *  3. la FAQ du site est aussi interrogée (recouvrement de mots) ;
 *  4. la meilleure réponse est renvoyée, sinon une réponse d'orientation.
 *
 * Réponse : { text, links?: [{ label, to }], actions?: [{ type, product, label }], suggestions?: [] }
 */
import i18n from '../i18n/config.js';
import { faqs } from '../data/faq.js';
import { boutiqueProducts, offres, actualites } from '../data/mockData.js';
import { stations } from '../data/stations.js';
import { pickLang } from '../utils/i18nData.js';
import { formatDate, LONG_DATE } from '../utils/locale.js';

/* ------------------------------------------------------------------ */
/* Normalisation du texte                                              */
/* ------------------------------------------------------------------ */

export function normalize(str) {
  return String(str)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9,.\s]/g, ' ')
    .replace(/[.,](?!\d)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

const STOPWORDS = new Set(
  (
    'le la les un une des de du d l a au aux et ou en est ce ca que qui quoi quel quelle quels quelles ' +
    'je tu il elle on nous vous ils elles mon ma mes ton ta tes son sa ses notre votre vos leur leurs ' +
    'pour par sur dans avec sans pas ne plus se s y t il est-ce comment puis peut peux faire fait ' +
    'the a an of to in on for with is are do does can i you we my your how what where when which it ' +
    'o os as um uma de do da dos das e em no na nos nas para por com sem que como onde quando qual eu ' +
    'voce meu minha seu sua posso pode ser esta'
  ).split(' ')
);

function tokens(str) {
  return normalize(str)
    .split(' ')
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => (w.length > 4 ? w.replace(/(es|s)$/, '') : w));
}

/** Vrai si le texte normalisé contient l'expression (mot entier / début de mot). */
function has(text, phrase) {
  const p = normalize(phrase);
  if (!p) return false;
  return new RegExp(`(^|\\s)${p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(text);
}

/* ------------------------------------------------------------------ */
/* Textes de l'assistant (FR / EN / PT)                                */
/* ------------------------------------------------------------------ */

const L = {
  fr: {
    greeting: 'Bonjour 👋 Je suis l’assistant ZENER. Je peux vous renseigner sur la ZenCard, nos produits et leurs prix, nos coordonnées, la commande, nos offres d’emploi… Que souhaitez-vous savoir ?',
    thanks: 'Avec plaisir ! Avez-vous une autre question ?',
    bye: 'Merci de votre visite et à bientôt chez ZENER 👋',
    contact: (c) => `Vous pouvez joindre ZENER Bénin :\n📞 Téléphone : ${c.phone}\n✉️ Email : ${c.email}\n📍 Adresse : ${c.address}\n🕗 Horaires : ${c.days}, ${c.time}
🌐 Site du groupe : www.zener.tg`,
    hours: (c) => `Nos équipes vous répondent : ${c.days}, ${c.time}.\nEn dehors de ces horaires, laissez-nous un message via le formulaire de contact : nous vous recontacterons rapidement.`,
    location: (s, c) => `Notre siège se trouve à ${s.city} :\n📍 ${s.address}\n📞 ${s.phone}\n🕗 ${c.days}, ${c.time}\n\nLa page Stations affiche la carte et vous permet d’obtenir votre itinéraire en un clic. Notre réseau au Bénin est en cours de développement.`,
    products: (list) => `Voici notre gamme de gaz Enora.bj (bouteilles jaunes) disponible en ligne :\n${list}\n\nVous pouvez commander directement : retrait en station ou livraison à domicile.`,
    product: (p) => `${p.name} : ${p.price}.\nVous pouvez l’ajouter au panier puis choisir le retrait en station ou la livraison à domicile.`,
    productUnknown: (list) => `Je n’ai pas trouvé ce format exact. Formats disponibles :\n${list}`,
    order: 'Pour commander :\n1. Ajoutez vos produits au panier (page Boutique).\n2. Ouvrez le panier et cliquez sur « Passer la commande ».\n3. Renseignez vos coordonnées.\n4. Choisissez le retrait en station ou la livraison à domicile.\n5. Choisissez le paiement : à la livraison / en station, ou Mobile Money.\nNotre équipe vous contacte ensuite pour confirmer la commande.',
    payment: 'Deux modes de paiement sont proposés lors de la commande :\n• Paiement à la livraison ou en station\n• Mobile Money',
    delivery: 'Deux options lors de la commande :\n• Retrait en station (au siège de Cotonou pour le moment)\n• Livraison à domicile : indiquez votre quartier, rue et points de repère.',
    cart: (n) => (n > 0 ? `Votre panier contient ${n} article${n > 1 ? 's' : ''}. Vous pouvez le consulter et passer commande.` : 'Votre panier est vide pour le moment. Découvrez nos produits dans la boutique.'),
    careers: (list) => `Nous recrutons ! Offres ouvertes :\n${list}\n\nVous pouvez aussi envoyer une candidature spontanée depuis la page Carrières.`,
    careersNone: 'Aucune offre n’est ouverte pour le moment, mais les candidatures spontanées sont les bienvenues depuis la page Carrières.',
    news: (list) => `Nos dernières actualités :\n${list}`,
    about: 'ZENER est un groupe énergétique africain présent au Bénin, au Togo et en Guinée-Bissau. Il est actif dans les carburants, le gaz, les lubrifiants, la mobilité et les solutions énergétiques pour les particuliers, les entreprises et les institutions. ZENER Bénin est basé à Cotonou.',
    energies: (list) => `ZENER est une société d’énergies. Nous proposons :
${list}

Nous vous apportons l’énergie — contactez-nous pour toute demande professionnelle.`,
    services: 'Nos domaines d’intervention :\n• Distribution de carburants\n• Gaz domestique (gamme Enora)\n• Lubrifiants\n• Services de proximité\n• Environnement & écosystème\nNous proposons aussi des solutions sur mesure pour les entreprises et institutions.',
    clientSpace: 'Votre espace client vous permet de consulter vos ZenCards, suivre vos transactions et déposer ou suivre une réclamation. Connectez-vous ou créez un compte depuis « Espace client ».',
    bonPlan: 'Retrouvez nos offres spéciales et promotions ZenCard du moment sur la page Bons plans.',
    privacy: 'ZENER protège vos données personnelles : elles sont utilisées uniquement pour le service demandé (contact, newsletter, demande ZenCard) et ne sont pas cédées à des tiers sans votre consentement.',
    newsletter: 'Pour recevoir nos actualités et offres, inscrivez-vous à la newsletter en bas de chaque page (adresse email + acceptation de la politique de confidentialité).',
    zencardBenefits: 'La ZenCard, c’est :\n• Paiement rapide en station\n• Une solution sécurisée\n• Le suivi de vos dépenses carburant\n• Acceptée dans le réseau ZENER\nPour l’obtenir : formulaire en ligne → validation par notre équipe → retrait de la carte en station.',
    fallback: 'Je n’ai pas trouvé de réponse précise à votre question. Voici ce que je peux vous indiquer — ou contactez directement nos équipes :',
    fallbackContact: (c) => `📞 ${c.phone} · ✉️ ${c.email}`,
    links: {
      contact: 'Nous contacter', stations: 'Voir la carte', zencard: 'Demander ma ZenCard', shop: 'Voir la boutique',
      cart: 'Ouvrir le panier', careers: 'Voir les offres', news: 'Toutes les actualités', about: 'À propos',
      services: 'Nos services', client: 'Espace client', bonPlan: 'Bons plans', faq: 'FAQ complète', privacy: 'Confidentialité',
      addToCart: 'Ajouter au panier',
    },
    suggestions: {
      start: ['Comment obtenir ma ZenCard ?', 'Quel est le prix du gaz ?', 'Comment vous contacter ?'],
      zencard: ['Comment recharger ma ZenCard ?', 'La ZenCard est-elle payante ?', 'Où se trouve votre siège ?'],
      shop: ['Comment commander ?', 'Quels modes de paiement ?', 'Livrez-vous à domicile ?'],
      contact: ['Quels sont vos horaires ?', 'Où se trouve votre siège ?', 'Comment déposer une réclamation ?'],
      careers: ['Comment envoyer une candidature spontanée ?', 'Qui est ZENER ?'],
      generic: ['Comment obtenir ma ZenCard ?', 'Quel est le prix du gaz ?', 'Avez-vous des offres d’emploi ?'],
    },
  },
  en: {
    greeting: 'Hello 👋 I’m the ZENER assistant. I can help with the ZenCard, our products and prices, our contact details, ordering, job openings… What would you like to know?',
    thanks: 'You’re welcome! Any other question?',
    bye: 'Thank you for visiting, see you soon at ZENER 👋',
    contact: (c) => `You can reach ZENER Benin:\n📞 Phone: ${c.phone}\n✉️ Email: ${c.email}\n📍 Address: ${c.address}\n🕗 Hours: ${c.days}, ${c.time}
🌐 Group website: www.zener.tg`,
    hours: (c) => `Our teams are available ${c.days}, ${c.time}.\nOutside these hours, leave us a message through the contact form and we’ll get back to you quickly.`,
    location: (s, c) => `Our head office is in ${s.city}:\n📍 ${s.address}\n📞 ${s.phone}\n🕗 ${c.days}, ${c.time}\n\nThe Stations page shows the map and gives you directions in one click. Our network in Benin is growing.`,
    products: (list) => `Here is our Enora.bj gas range (yellow cylinders) available online:\n${list}\n\nYou can order directly: pick-up at a station or home delivery.`,
    product: (p) => `${p.name}: ${p.price}.\nYou can add it to your cart, then choose station pick-up or home delivery.`,
    productUnknown: (list) => `I couldn’t find that exact size. Available sizes:\n${list}`,
    order: 'To order:\n1. Add products to your cart (Shop page).\n2. Open the cart and click “Checkout”.\n3. Enter your contact details.\n4. Choose station pick-up or home delivery.\n5. Choose payment: on delivery / at the station, or Mobile Money.\nOur team then contacts you to confirm the order.',
    payment: 'Two payment methods are available at checkout:\n• Payment on delivery or at the station\n• Mobile Money',
    delivery: 'Two options at checkout:\n• Station pick-up (Cotonou head office for now)\n• Home delivery: give your neighbourhood, street and landmarks.',
    cart: (n) => (n > 0 ? `Your cart contains ${n} item${n > 1 ? 's' : ''}. You can review it and check out.` : 'Your cart is empty for now. Discover our products in the shop.'),
    careers: (list) => `We’re hiring! Open positions:\n${list}\n\nYou can also send a spontaneous application from the Careers page.`,
    careersNone: 'No positions are open right now, but spontaneous applications are welcome from the Careers page.',
    news: (list) => `Our latest news:\n${list}`,
    about: 'ZENER is an African energy group present in Benin, Togo and Guinea-Bissau. It operates in fuel, gas, lubricants, mobility and energy solutions for individuals, businesses and institutions. ZENER Benin is based in Cotonou.',
    energies: (list) => `ZENER is an energy company. We offer:
${list}

We bring you energy — contact us for any business request.`,
    services: 'Our areas of activity:\n• Fuel distribution\n• Household gas (Enora range)\n• Lubricants\n• Neighbourhood services\n• Environment & ecosystem\nWe also offer tailored solutions for businesses and institutions.',
    clientSpace: 'Your client space lets you view your ZenCards, track your transactions and file or follow a complaint. Log in or create an account from “Client space”.',
    bonPlan: 'Find our current special offers and ZenCard promotions on the Deals page.',
    privacy: 'ZENER protects your personal data: it is only used for the service requested (contact, newsletter, ZenCard request) and is not shared with third parties without your consent.',
    newsletter: 'To receive our news and offers, subscribe to the newsletter at the bottom of every page (email address + acceptance of the privacy policy).',
    zencardBenefits: 'The ZenCard offers:\n• Fast payment at the station\n• A secure solution\n• Tracking of your fuel spending\n• Accepted across the ZENER network\nTo get one: online form → validation by our team → pick up your card at the station.',
    fallback: 'I couldn’t find a precise answer to your question. Here is what I can suggest — or contact our teams directly:',
    fallbackContact: (c) => `📞 ${c.phone} · ✉️ ${c.email}`,
    links: {
      contact: 'Contact us', stations: 'See the map', zencard: 'Request my ZenCard', shop: 'Visit the shop',
      cart: 'Open the cart', careers: 'See openings', news: 'All news', about: 'About us',
      services: 'Our services', client: 'Client space', bonPlan: 'Deals', faq: 'Full FAQ', privacy: 'Privacy',
      addToCart: 'Add to cart',
    },
    suggestions: {
      start: ['How do I get my ZenCard?', 'What is the price of gas?', 'How can I contact you?'],
      zencard: ['How do I top up my ZenCard?', 'Is there a fee for the ZenCard?', 'Where is your head office?'],
      shop: ['How do I order?', 'Which payment methods?', 'Do you deliver to homes?'],
      contact: ['What are your opening hours?', 'Where is your head office?', 'How do I file a complaint?'],
      careers: ['How do I send a spontaneous application?', 'Who is ZENER?'],
      generic: ['How do I get my ZenCard?', 'What is the price of gas?', 'Do you have job openings?'],
    },
  },
  pt: {
    greeting: 'Olá 👋 Sou o assistente ZENER. Posso informá-lo sobre o ZenCard, os nossos produtos e preços, os nossos contactos, as encomendas, as ofertas de emprego… O que gostaria de saber?',
    thanks: 'Com todo o gosto! Tem mais alguma pergunta?',
    bye: 'Obrigado pela sua visita, até breve na ZENER 👋',
    contact: (c) => `Pode contactar a ZENER Benim:\n📞 Telefone: ${c.phone}\n✉️ E-mail: ${c.email}\n📍 Morada: ${c.address}\n🕗 Horário: ${c.days}, ${c.time}
🌐 Site do grupo: www.zener.tg`,
    hours: (c) => `Horário de atendimento das nossas equipas: ${c.days}, ${c.time}.\nFora deste horário, deixe-nos uma mensagem através do formulário de contacto: responderemos rapidamente.`,
    location: (s, c) => `A nossa sede fica em ${s.city}:\n📍 ${s.address}\n📞 ${s.phone}\n🕗 ${c.days}, ${c.time}\n\nA página Postos mostra o mapa e permite obter o itinerário num clique. A nossa rede no Benim está em desenvolvimento.`,
    products: (list) => `Esta é a nossa gama de gás Enora.bj (garrafas amarelas) disponível online:\n${list}\n\nPode encomendar diretamente: levantamento no posto ou entrega ao domicílio.`,
    product: (p) => `${p.name}: ${p.price}.\nPode adicioná-lo ao carrinho e depois escolher o levantamento no posto ou a entrega ao domicílio.`,
    productUnknown: (list) => `Não encontrei esse formato exato. Formatos disponíveis:\n${list}`,
    order: 'Para encomendar:\n1. Adicione os produtos ao carrinho (página Loja).\n2. Abra o carrinho e clique em « Finalizar a encomenda ».\n3. Indique os seus dados.\n4. Escolha o levantamento no posto ou a entrega ao domicílio.\n5. Escolha o pagamento: na entrega / no posto, ou Mobile Money.\nA nossa equipa contacta-o depois para confirmar a encomenda.',
    payment: 'Na encomenda estão disponíveis dois modos de pagamento:\n• Pagamento na entrega ou no posto\n• Mobile Money',
    delivery: 'Duas opções na encomenda:\n• Levantamento no posto (sede de Cotonou, por agora)\n• Entrega ao domicílio: indique o bairro, a rua e pontos de referência.',
    cart: (n) => (n > 0 ? `O seu carrinho contém ${n} artigo${n > 1 ? 's' : ''}. Pode consultá-lo e finalizar a encomenda.` : 'O seu carrinho está vazio de momento. Descubra os nossos produtos na loja.'),
    careers: (list) => `Estamos a recrutar! Ofertas abertas:\n${list}\n\nTambém pode enviar uma candidatura espontânea na página Carreiras.`,
    careersNone: 'De momento não há ofertas abertas, mas as candidaturas espontâneas são bem-vindas na página Carreiras.',
    news: (list) => `As nossas últimas notícias:\n${list}`,
    about: 'A ZENER é um grupo energético africano presente no Benim, no Togo e na Guiné-Bissau. Atua nos combustíveis, no gás, nos lubrificantes, na mobilidade e em soluções energéticas para particulares, empresas e instituições. A ZENER Benim está sediada em Cotonou.',
    energies: (list) => `A ZENER é uma empresa de energias. Propomos:
${list}

Levamos-lhe a energia — contacte-nos para qualquer pedido profissional.`,
    services: 'As nossas áreas de intervenção:\n• Distribuição de combustíveis\n• Gás doméstico (gama Enora)\n• Lubrificantes\n• Serviços de proximidade\n• Ambiente e ecossistema\nPropomos também soluções à medida para empresas e instituições.',
    clientSpace: 'A sua área de cliente permite consultar os seus ZenCards, acompanhar as suas transações e apresentar ou acompanhar uma reclamação. Inicie sessão ou crie uma conta em « Área de cliente ».',
    bonPlan: 'Encontre as nossas ofertas especiais e promoções ZenCard do momento na página Promoções.',
    privacy: 'A ZENER protege os seus dados pessoais: são utilizados apenas para o serviço solicitado (contacto, newsletter, pedido de ZenCard) e não são cedidos a terceiros sem o seu consentimento.',
    newsletter: 'Para receber as nossas notícias e ofertas, subscreva a newsletter no fundo de cada página (endereço de e-mail + aceitação da política de privacidade).',
    zencardBenefits: 'O ZenCard oferece:\n• Pagamento rápido no posto\n• Uma solução segura\n• Acompanhamento das despesas de combustível\n• Aceite na rede ZENER\nPara o obter: formulário online → validação pela nossa equipa → levantamento do cartão no posto.',
    fallback: 'Não encontrei uma resposta precisa para a sua pergunta. Eis o que lhe posso sugerir — ou contacte diretamente as nossas equipas:',
    fallbackContact: (c) => `📞 ${c.phone} · ✉️ ${c.email}`,
    links: {
      contact: 'Contacte-nos', stations: 'Ver o mapa', zencard: 'Pedir o meu ZenCard', shop: 'Ver a loja',
      cart: 'Abrir o carrinho', careers: 'Ver as ofertas', news: 'Todas as notícias', about: 'Sobre nós',
      services: 'Os nossos serviços', client: 'Área de cliente', bonPlan: 'Promoções', faq: 'FAQ completa', privacy: 'Privacidade',
      addToCart: 'Adicionar ao carrinho',
    },
    suggestions: {
      start: ['Como obter o meu ZenCard?', 'Qual é o preço do gás?', 'Como vos posso contactar?'],
      zencard: ['Como recarregar o meu ZenCard?', 'O ZenCard é pago?', 'Onde fica a vossa sede?'],
      shop: ['Como encomendar?', 'Que modos de pagamento?', 'Fazem entregas ao domicílio?'],
      contact: ['Qual é o vosso horário?', 'Onde fica a vossa sede?', 'Como apresentar uma reclamação?'],
      careers: ['Como enviar uma candidatura espontânea?', 'Quem é a ZENER?'],
      generic: ['Como obter o meu ZenCard?', 'Qual é o preço do gás?', 'Têm ofertas de emprego?'],
    },
  },
};

const PATHS = {
  contact: '/contact', stations: '/stations', zencard: '/zencard', shop: '/boutique', cart: '/panier',
  careers: '/carrieres', news: '/actualites', about: '/a-propos', services: '/services',
  client: '/portail-client/connexion', bonPlan: '/bon_plan', faq: '/faq', privacy: '/confidentialite',
};

/* ------------------------------------------------------------------ */
/* Intentions                                                          */
/* ------------------------------------------------------------------ */

const ZEN = ['zencard', 'zen card', 'carte', 'card', 'cartao'];

const INTENTS = [
  { id: 'greeting', short: true, kw: ['bonjour', 'bonsoir', 'salut', 'coucou', 'hello', 'hi', 'hey', 'good morning', 'ola', 'bom dia', 'boa tarde', 'boa noite'] },
  { id: 'thanks', short: true, kw: ['merci', 'thanks', 'thank you', 'obrigado', 'obrigada', 'parfait', 'super', 'great', 'perfeito'] },
  { id: 'bye', short: true, kw: ['au revoir', 'bye', 'goodbye', 'a bientot', 'adeus', 'tchau', 'ate logo'] },

  { id: 'zencard_topup', kw: ['recharger', 'recharge', 'rechargement', 'top up', 'topup', 'reload', 'recarregar', 'recarga', 'solde', 'balance', 'saldo', 'crediter'], boost: ZEN },
  { id: 'zencard_fee', kw: ['payant', 'gratuit', 'frais', 'cout', 'coute', 'fee', 'fees', 'free', 'cost', 'pago', 'gratis', 'custo', 'tarif carte'], boost: ZEN, needs: ZEN },
  { id: 'zencard_get', kw: ['obtenir', 'demander', 'demande', 'avoir', 'souscrire', 'commander ma carte', 'get', 'apply', 'request', 'obter', 'pedir', 'pedido', 'adherer'], boost: ZEN, needs: ZEN },
  { id: 'zencard', kw: ['zencard', 'zen card', 'carte carburant', 'carte de paiement', 'fuel card', 'cartao', 'avantage', 'benefit', 'vantagem'] },

  { id: 'product', kw: [], custom: (text) => (/\d+([.,]\d+)?\s?kg/.test(text) ? 5 : 0) },
  { id: 'products', kw: ['prix', 'tarif', 'combien', 'gaz', 'bouteille', 'enora', 'produit', 'boutique', 'acheter', 'price', 'prices', 'how much', 'gas', 'bottle', 'cylinder', 'buy', 'shop', 'product', 'preco', 'quanto', 'garrafa', 'botija', 'comprar', 'loja', 'produto', 'accessoire'] },
  { id: 'payment', kw: ['paiement', 'payer', 'mobile money', 'momo', 'especes', 'cash', 'payment', 'pay', 'pagamento', 'pagar', 'dinheiro'] },
  { id: 'delivery', kw: ['livraison', 'livrer', 'livrez', 'domicile', 'retrait', 'recuperer', 'delivery', 'deliver', 'pick up', 'pickup', 'home', 'entrega', 'entregar', 'domicilio', 'levantamento'] },
  { id: 'order', kw: ['commander', 'commande', 'passer commande', 'order', 'checkout', 'encomendar', 'encomenda'] },
  { id: 'cart', kw: ['panier', 'cart', 'basket', 'carrinho'] },

  { id: 'hours', kw: ['horaire', 'heure', 'ouvert', 'ouverture', 'fermeture', 'ferme', 'hours', 'open', 'opening', 'closing', 'horario', 'aberto', 'abertura'] },
  { id: 'location', kw: ['adresse', 'ou se trouve', 'ou etes', 'ou trouver', 'situe', 'localisation', 'siege', 'station', 'proche', 'itineraire', 'carte des', 'plan', 'where', 'address', 'nearest', 'directions', 'head office', 'located', 'onde', 'morada', 'posto', 'sede', 'mapa', 'localizacao', 'cotonou'] },
  { id: 'contact', kw: ['contact', 'contacter', 'joindre', 'appeler', 'telephone', 'numero', 'email', 'mail', 'ecrire', 'service client', 'conseiller', 'call', 'phone', 'reach', 'customer service', 'contactar', 'telefone', 'ligar', 'apoio'] },

  { id: 'careers', kw: ['emploi', 'job', 'jobs', 'offre d emploi', 'recrutement', 'recrute', 'recrutez', 'candidature', 'postuler', 'stage', 'cv', 'carriere', 'travailler', 'career', 'hiring', 'vacancy', 'position', 'application', 'spontaneous', 'spontanee', 'resume', 'internship', 'espontanea', 'emprego', 'vaga', 'candidatura', 'carreira', 'trabalhar', 'estagio'] },
  { id: 'news', kw: ['actualite', 'actu', 'nouvelle', 'nouveaute', 'news', 'latest', 'noticia', 'novidade'] },
  { id: 'about', kw: ['qui etes', 'qui est zener', 'c est quoi zener', 'a propos', 'societe', 'groupe', 'pays', 'presence', 'histoire', 'about', 'who are', 'who is', 'company', 'sobre', 'quem e', 'quem sao', 'grupo', 'paises'] },
  { id: 'energies', kw: ['energie', 'energies', 'gasoil', 'super', 'jet a1', 'jet', 'kerosene', 'fuel oil', 'butane', 'propane', 'hydrogene', 'cng', 'gnc', 'gnv', 'bitume', 'solaire', 'eolien', 'eolienne', 'electrique', 'renouvelable', 'energy', 'hydrogen', 'bitumen', 'solar', 'wind', 'electric', 'renewable', 'energia', 'hidrogenio', 'betume', 'eolica', 'eletrica', 'renovavel', 'gasoleo'] },
  { id: 'services', kw: ['service', 'services', 'solution', 'lubrifiant', 'carburant', 'essence', 'diesel', 'fuel', 'lubricant', 'servico', 'solucao', 'combustivel', 'lubrificante', 'gasolina'] },
  { id: 'complaint', kw: ['reclamation', 'plainte', 'probleme', 'litige', 'reclamer', 'complaint', 'problem', 'issue', 'claim', 'reclamacao', 'problema', 'queixa'] },
  { id: 'client', kw: ['espace client', 'portail', 'compte', 'connexion', 'connecter', 'inscription', 'login', 'account', 'sign up', 'sign in', 'conta', 'portal', 'area de cliente', 'iniciar sessao', 'transaction', 'transacao'] },
  { id: 'business', kw: ['entreprise', 'pme', 'flotte', 'professionnel', 'institution', 'b2b', 'business', 'fleet', 'corporate', 'empresa', 'frota', 'profissional'] },
  { id: 'bonPlan', kw: ['promo', 'promotion', 'bon plan', 'bons plans', 'reduction', 'offre speciale', 'deal', 'discount', 'promocao', 'desconto', 'oferta especial'] },
  { id: 'privacy', kw: ['donnees', 'confidentialite', 'rgpd', 'vie privee', 'privacy', 'personal data', 'gdpr', 'privacidade', 'dados pessoais'] },
  { id: 'newsletter', kw: ['newsletter', 'abonner', 'abonnement', 'subscribe', 'subscrever', 'subscricao'] },
];

/** Intention → question de la FAQ dont la réponse officielle est réutilisée. */
const FAQ_FOR = { zencard_get: 1, zencard_topup: 2, complaint: 4, zencard_fee: 7, business: 8 };

function scoreIntent(intent, text, words) {
  let score = 0;
  for (const k of intent.kw) {
    if (has(text, k)) score += normalize(k).includes(' ') ? 2.5 : 1.5;
  }
  if (intent.custom) score += intent.custom(text);
  if (intent.needs && !intent.needs.some((k) => has(text, k))) return 0;
  if (score > 0 && intent.boost && intent.boost.some((k) => has(text, k))) score += 1.5;
  // les formules de politesse ne gagnent que sur les messages courts
  if (intent.short && words.length > 4) score = Math.min(score, 0.5);
  return score;
}

/** Recherche dans la FAQ (toutes langues) par recouvrement de mots. */
function searchFaq(words) {
  if (words.length === 0) return null;
  const set = new Set(words);
  let best = null;
  for (const f of faqs) {
    const qWords = new Set(Object.values(f.question).flatMap((q) => tokens(q)));
    let hit = 0;
    set.forEach((w) => {
      if (qWords.has(w)) hit += 1;
    });
    const score = hit / Math.max(3, set.size);
    if (!best || score > best.score) best = { faq: f, score, hit };
  }
  return best && best.hit >= 2 && best.score >= 0.4 ? best : null;
}

/* ------------------------------------------------------------------ */
/* Construction des réponses                                           */
/* ------------------------------------------------------------------ */

function contactInfo(lang) {
  const t = i18n.getFixedT(lang);
  return {
    phone: t('contact.info.phone.value'),
    email: t('contact.info.email.value'),
    address: t('contact.info.address.line1'),
    days: t('contact.info.hours.days'),
    time: t('contact.info.hours.time'),
  };
}

const link = (lang, key) => ({ label: L[lang].links[key], to: PATHS[key] });

function productList() {
  return boutiqueProducts.map((p) => `• ${p.name} — ${p.price}`).join('\n');
}

function findProduct(text) {
  const m = text.match(/(\d+(?:[.,]\d+)?)\s?kg/);
  if (!m) return null;
  const size = m[1].replace('.', ',');
  // "5kg" ne doit pas correspondre à "12,5kg" ni "25kg" : le format doit
  // commencer au début du nombre.
  const re = new RegExp(`(^|[^0-9,])${size.replace(',', '\\,')}kg`);
  return boutiqueProducts.find((p) => re.test(normalize(p.name).replace(/\s/g, ''))) || null;
}

function answerFor(id, lang, text, ctx) {
  const T = L[lang];
  const c = contactInfo(lang);
  const faqAnswer = (fid) => pickLang(faqs.find((f) => f.id === fid)?.answer, lang);

  switch (id) {
    case 'greeting':
      return { text: T.greeting, suggestions: T.suggestions.start };
    case 'thanks':
      return { text: T.thanks, suggestions: T.suggestions.generic };
    case 'bye':
      return { text: T.bye };

    case 'zencard_get':
      return { text: `${faqAnswer(1)}\n\n${T.zencardBenefits.split('\n').slice(-1)[0]}`, links: [link(lang, 'zencard')], suggestions: T.suggestions.zencard };
    case 'zencard_topup':
      return { text: faqAnswer(2), links: [link(lang, 'client'), link(lang, 'zencard')], suggestions: T.suggestions.zencard };
    case 'zencard_fee':
      return { text: faqAnswer(7), links: [link(lang, 'zencard')], suggestions: T.suggestions.zencard };
    case 'zencard':
      return { text: T.zencardBenefits, links: [link(lang, 'zencard')], suggestions: T.suggestions.zencard };

    case 'product': {
      const p = findProduct(text);
      if (!p) return { text: T.productUnknown(productList()), links: [link(lang, 'shop')], suggestions: T.suggestions.shop };
      return {
        text: T.product(p),
        actions: [{ type: 'addToCart', product: p, label: T.links.addToCart }],
        links: [link(lang, 'shop')],
        suggestions: T.suggestions.shop,
      };
    }
    case 'products':
      return { text: T.products(productList()), links: [link(lang, 'shop')], suggestions: T.suggestions.shop };
    case 'order':
      return { text: T.order, links: [link(lang, 'shop'), link(lang, 'cart')], suggestions: T.suggestions.shop };
    case 'payment':
      return { text: T.payment, links: [link(lang, 'cart')], suggestions: T.suggestions.shop };
    case 'delivery':
      return { text: T.delivery, links: [link(lang, 'shop')], suggestions: T.suggestions.shop };
    case 'cart':
      return { text: T.cart(ctx.cartCount || 0), links: [link(lang, ctx.cartCount ? 'cart' : 'shop')], suggestions: T.suggestions.shop };

    case 'contact':
      return { text: T.contact(c), links: [link(lang, 'contact')], suggestions: T.suggestions.contact };
    case 'hours':
      return { text: T.hours(c), links: [link(lang, 'contact')], suggestions: T.suggestions.contact };
    case 'location': {
      const s = stations[0];
      return { text: T.location(s, c), links: [link(lang, 'stations')], suggestions: T.suggestions.contact };
    }

    case 'careers': {
      const open = offres.filter((o) => o.actif);
      if (open.length === 0) return { text: T.careersNone, links: [link(lang, 'careers')] };
      const list = open
        .map((o) => `• ${pickLang(o.titre, lang)} — ${o.ville}, ${pickLang(o.type_contrat, lang)}`)
        .join('\n');
      return {
        text: T.careers(list),
        links: [
          ...open.slice(0, 3).map((o) => ({ label: pickLang(o.titre, lang), to: `/carrieres/offre/${o.id}` })),
          link(lang, 'careers'),
        ],
        suggestions: T.suggestions.careers,
      };
    }
    case 'news': {
      const latest = [...actualites].sort((a, b) => (a.created_at < b.created_at ? 1 : -1)).slice(0, 3);
      const list = latest.map((a) => `• ${pickLang(a.titre, lang)} (${formatDate(a.created_at, lang, LONG_DATE)})`).join('\n');
      return {
        text: T.news(list),
        links: [...latest.map((a) => ({ label: pickLang(a.titre, lang), to: `/news/${a.id}` })), link(lang, 'news')],
      };
    }
    case 'about':
      return { text: T.about, links: [link(lang, 'about')], suggestions: T.suggestions.generic };
    case 'energies': {
      const items = i18n.getFixedT(lang)('services.energies.items', { returnObjects: true });
      const list = items.map((x) => `• ${x}`).join(String.fromCharCode(10));
      return { text: T.energies(list), links: [link(lang, 'services'), link(lang, 'contact')], suggestions: T.suggestions.generic };
    }
    case 'services':
      return { text: T.services, links: [link(lang, 'services')], suggestions: T.suggestions.generic };
    case 'complaint':
      return { text: faqAnswer(4), links: [link(lang, 'client'), link(lang, 'contact')], suggestions: T.suggestions.contact };
    case 'client':
      return { text: T.clientSpace, links: [link(lang, 'client')], suggestions: T.suggestions.contact };
    case 'business':
      return { text: faqAnswer(8), links: [link(lang, 'contact'), link(lang, 'services')], suggestions: T.suggestions.generic };
    case 'bonPlan':
      return { text: T.bonPlan, links: [link(lang, 'bonPlan')], suggestions: T.suggestions.zencard };
    case 'privacy':
      return { text: T.privacy, links: [link(lang, 'privacy')] };
    case 'newsletter':
      return { text: T.newsletter };
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                      */
/* ------------------------------------------------------------------ */

/**
 * @param {string} message  question du visiteur
 * @param {string} lang     'fr' | 'en' | 'pt'
 * @param {{ cartCount?: number }} ctx
 */
export function answer(message, lang = 'fr', ctx = {}) {
  const lng = L[lang] ? lang : 'fr';
  const text = normalize(message);
  const words = tokens(message);

  let best = { id: null, score: 0 };
  for (const intent of INTENTS) {
    const s = scoreIntent(intent, text, words);
    if (s > best.score) best = { id: intent.id, score: s };
  }

  // La FAQ prime si elle correspond nettement mieux qu'une intention faible.
  const faqHit = searchFaq(words);
  if (faqHit && (best.score < 2 || faqHit.score >= 0.75)) {
    const mapped = Object.entries(FAQ_FOR).find(([, fid]) => fid === faqHit.faq.id);
    if (mapped) return answerFor(mapped[0], lng, text, ctx);
    return {
      text: pickLang(faqHit.faq.answer, lng),
      links: [link(lng, 'faq')],
      suggestions: L[lng].suggestions.generic,
    };
  }

  if (best.id && best.score >= 1.5) {
    const reply = answerFor(best.id, lng, text, ctx);
    if (reply) return reply;
  }

  const c = contactInfo(lng);
  return {
    text: `${L[lng].fallback}\n${L[lng].fallbackContact(c)}`,
    links: [link(lng, 'faq'), link(lng, 'contact')],
    suggestions: L[lng].suggestions.generic,
  };
}

export function welcomeSuggestions(lang) {
  return (L[lang] || L.fr).suggestions.start;
}
