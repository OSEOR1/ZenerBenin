/**
 * Données factices (mock).
 *
 * Ces tableaux/objets remplacent temporairement les données qui viendront
 * de l'API branchée sur PostgreSQL. Chaque export mime la forme des
 * modèles Django d'origine (JobOffer, Actualite, ...) pour que le
 * remplacement par de vrais appels API (fetch/axios) plus tard ne demande
 * que de changer la source de données, pas la forme des données ni les
 * composants qui les consomment.
 *
 * Les champs textuels destinés à l'affichage sont bilingues ({ fr, en } —
 * voir src/utils/i18nData.js::pickLang) pour suivre la langue active du site.
 */

export const offres = [
  {
    id: 1,
    titre: { fr: 'Responsable Commercial', en: 'Sales Manager', pt: "Responsável Comercial" },
    ville: 'Cotonou',
    type_contrat: { fr: 'CDI', en: 'Permanent contract', pt: "Contrato sem termo" },
    departement: { fr: 'Direction Commerciale', en: 'Sales Department', pt: "Direção Comercial" },
    date_limite: '2026-09-30',
    created_at: '2026-07-01',
    actif: true,
    description: {
      fr:
        "ZENER recherche un(e) Responsable Commercial(e) pour piloter le développement " +
        "commercial de son réseau de stations-services et renforcer les relations avec " +
        "les partenaires stratégiques.",
      en:
        "ZENER is looking for a Sales Manager to drive the commercial development of its " +
        "network of service stations and strengthen relationships with strategic partners.",
      pt: "A ZENER procura um(a) Responsável Comercial para conduzir o desenvolvimento comercial da sua rede de postos de abastecimento e reforçar as relações com os parceiros estratégicos.",
    },
    missions: {
      fr:
        "Développer le portefeuille clients professionnels.\n" +
        "Négocier les accords de distribution avec les partenaires.\n" +
        "Suivre les objectifs commerciaux du réseau de stations.\n" +
        "Encadrer une équipe de commerciaux terrain.",
      en:
        "Grow the portfolio of business clients.\n" +
        "Negotiate distribution agreements with partners.\n" +
        "Track the sales targets of the station network.\n" +
        "Manage a team of field sales representatives.",
      pt: "Desenvolver a carteira de clientes profissionais.\nNegociar os acordos de distribuição com os parceiros.\nAcompanhar os objetivos comerciais da rede de postos.\nGerir uma equipa de comerciais de terreno.",
    },
    profil: {
      fr:
        "Bac+4/5 en commerce ou gestion.\n" +
        "5 ans d'expérience minimum dans une fonction commerciale similaire.\n" +
        "Excellent sens de la négociation et du relationnel.\n" +
        "Permis B indispensable.",
      en:
        "Master's degree in business or management.\n" +
        "At least 5 years of experience in a similar sales role.\n" +
        "Excellent negotiation and interpersonal skills.\n" +
        "Driving license required.",
      pt: "Mestrado em comércio ou gestão.\nMínimo de 5 anos de experiência numa função comercial semelhante.\nExcelente capacidade de negociação e de relacionamento.\nCarta de condução obrigatória.",
    },
  },
  {
    id: 2,
    titre: { fr: 'Technicien Maintenance Stations', en: 'Station Maintenance Technician', pt: "Técnico de Manutenção de Postos" },
    ville: 'Cotonou',
    type_contrat: { fr: 'CDD', en: 'Fixed-term contract', pt: "Contrato a termo" },
    departement: { fr: 'Exploitation', en: 'Operations', pt: "Exploração" },
    date_limite: '2026-08-15',
    created_at: '2026-06-20',
    actif: true,
    description: {
      fr:
        "Sous la responsabilité du chef d'exploitation, vous assurez la maintenance " +
        "préventive et curative des équipements de nos stations-services de la région.",
      en:
        "Reporting to the operations manager, you will handle preventive and corrective " +
        "maintenance of equipment at our service stations in the region.",
      pt: "Sob a responsabilidade do chefe de exploração, assegura a manutenção preventiva e corretiva dos equipamentos dos nossos postos de abastecimento da região.",
    },
    missions: {
      fr:
        "Assurer l'entretien des pompes et cuves.\n" +
        "Diagnostiquer et réparer les pannes techniques.\n" +
        "Veiller au respect des normes de sécurité QHSE.",
      en:
        "Maintain pumps and tanks.\n" +
        "Diagnose and repair technical faults.\n" +
        "Ensure compliance with QHSE safety standards.",
      pt: "Assegurar a manutenção das bombas e dos depósitos.\nDiagnosticar e reparar as avarias técnicas.\nZelar pelo cumprimento das normas de segurança QHSE.",
    },
    profil: {
      fr:
        "Formation technique (BTS/DUT électromécanique ou équivalent).\n" +
        "2 ans d'expérience en maintenance industrielle.\n" +
        "Disponibilité pour des déplacements régionaux.",
      en:
        "Technical degree (electromechanical or equivalent).\n" +
        "2 years of experience in industrial maintenance.\n" +
        "Willingness to travel regionally.",
      pt: "Formação técnica (curso técnico superior em eletromecânica ou equivalente).\n2 anos de experiência em manutenção industrial.\nDisponibilidade para deslocações regionais.",
    },
  },
  {
    id: 3,
    titre: { fr: 'Chargé(e) de Clientèle ZenCard', en: 'ZenCard Customer Advisor', pt: "Gestor(a) de Clientes ZenCard" },
    ville: 'Cotonou',
    type_contrat: { fr: 'Stage', en: 'Internship', pt: "Estágio" },
    departement: { fr: 'Relation Client', en: 'Customer Relations', pt: "Relação com o Cliente" },
    date_limite: null,
    created_at: '2026-07-10',
    actif: true,
    description: {
      fr:
        "Rejoignez l'équipe ZenCard pour accompagner les particuliers et entreprises " +
        "dans leurs démarches d'adhésion et de suivi de leur carte de paiement carburant.",
      en:
        "Join the ZenCard team to support individuals and businesses with sign-up and " +
        "follow-up for their fuel payment card.",
      pt: "Junte-se à equipa ZenCard para acompanhar particulares e empresas nos seus processos de adesão e de acompanhamento do seu cartão de pagamento de combustível.",
    },
    missions: {
      fr:
        "Traiter les demandes d'adhésion ZenCard.\n" +
        "Répondre aux sollicitations clients par téléphone et email.\n" +
        "Participer à l'amélioration du parcours client.",
      en:
        "Process ZenCard sign-up requests.\n" +
        "Respond to customer requests by phone and email.\n" +
        "Contribute to improving the customer journey.",
      pt: "Tratar os pedidos de adesão ZenCard.\nResponder às solicitações dos clientes por telefone e e-mail.\nParticipar na melhoria do percurso do cliente.",
    },
    profil: {
      fr:
        "Étudiant(e) en dernière année (commerce, communication).\n" +
        "Bon niveau rédactionnel et sens du service client.",
      en:
        "Final-year student (business, communication).\n" +
        "Good writing skills and customer-service mindset.",
      pt: "Estudante do último ano (comércio, comunicação).\nBoa capacidade de redação e sentido de serviço ao cliente.",
    },
  },
];

export const actualites = [
  {
    id: 1,
    titre: { fr: 'ZENER renforce son réseau de stations-services', en: 'ZENER expands its network of service stations', pt: "A ZENER reforça a sua rede de postos de abastecimento" },
    categorie: { fr: 'Entreprise', en: 'Company', pt: "Empresa" },
    created_at: '2026-06-28',
    image: '/images/station-banner.png',
    contenu: {
      fr:
        "ZENER Bénin poursuit l'extension de son réseau avec l'ouverture de nouvelles " +
        "stations-services, renforçant ainsi sa proximité avec les particuliers et les " +
        "entreprises sur l'ensemble du territoire béninois. Cette nouvelle phase " +
        "d'investissement s'inscrit dans la stratégie de développement durable du groupe.",
      en:
        "ZENER Bénin continues to expand its network with the opening of new service " +
        "stations, strengthening its proximity to individuals and businesses across " +
        "Benin. This new investment phase is part of the group's sustainable development " +
        "strategy.",
      pt: "A ZENER Benim prossegue a expansão da sua rede com a abertura de novos postos de abastecimento, reforçando assim a sua proximidade com particulares e empresas em todo o território beninense. Esta nova fase de investimento inscreve-se na estratégia de desenvolvimento sustentável do grupo.",
    },
  },
  {
    id: 2,
    titre: { fr: 'Politique QHSE : notre engagement au quotidien', en: 'QHSE Policy: our daily commitment', pt: "Política QHSE: o nosso compromisso diário" },
    categorie: { fr: 'QHSE', en: 'QHSE', pt: "QHSE" },
    created_at: '2026-05-28',
    image: '/images/qualite2.jpg',
    contenu: {
      fr:
        "Tous les jours, nous apportons de l'énergie au Bénin et nous nous engageons à le " +
        "faire dans le respect le plus strict des normes de qualité, d'hygiène, de sécurité " +
        "et d'environnement. Notre politique QHSE guide chacune de nos actions.",
      en:
        "Every day, we bring energy to Benin, and we are committed to doing so in strict " +
        "compliance with quality, health, safety and environmental standards. Our QHSE " +
        "policy guides every one of our actions.",
      pt: "Todos os dias, levamos energia ao Benim e comprometemo-nos a fazê-lo no mais estrito respeito pelas normas de qualidade, higiene, segurança e ambiente. A nossa política QHSE orienta cada uma das nossas ações.",
    },
  },
  {
    id: 3,
    titre: { fr: 'ZenCard : déjà plus de 5000 utilisateurs satisfaits', en: 'ZenCard: already over 5,000 satisfied users', pt: "ZenCard: já mais de 5000 utilizadores satisfeitos" },
    categorie: { fr: 'ZenCard', en: 'ZenCard', pt: "ZenCard" },
    created_at: '2026-05-10',
    image: '/images/zencard_product.jpg',
    contenu: {
      fr:
        "La carte ZenCard poursuit son succès auprès des particuliers et des entreprises " +
        "béninoises, simplifiant chaque jour un peu plus la gestion des dépenses carburant " +
        "grâce à un paiement rapide et sécurisé dans tout le réseau ZENER.",
      en:
        "The ZenCard keeps growing in popularity among individuals and businesses in " +
        "Benin, making fuel expense management simpler every day thanks to fast, secure " +
        "payment across the entire ZENER network.",
      pt: "O cartão ZenCard continua a ter sucesso junto de particulares e empresas beninenses, simplificando cada dia um pouco mais a gestão das despesas de combustível graças a um pagamento rápido e seguro em toda a rede ZENER.",
    },
  },
  // Visuels publiés par Zener Bénin (affiches carrées : `poster: true` pour
  // les afficher en entier plutôt que recadrés).
  {
    id: 4,
    titre: {
      fr: 'Pâques : Zener Bénin vous souhaite une joyeuse fête',
      en: 'Easter: Zener Benin wishes you a happy celebration',
      pt: 'Páscoa: a Zener Benim deseja-lhe uma feliz celebração',
    },
    categorie: { fr: 'Vœux', en: 'Greetings', pt: 'Votos' },
    created_at: '2026-04-05',
    image: '/images/news/zener-paques-2026.jpg',
    poster: true,
    contenu: {
      fr:
        "À l'occasion de la fête de Pâques, toute l'équipe de Zener Bénin vous souhaite une " +
        "joyeuse fête, à vous et à vos proches.\n" +
        "Nos équipes restent à votre service au siège de Cotonou (Carré 426, Quartier Gbenan) " +
        "et au 01 92 35 00 00. Nous vous apportons l'énergie.",
      en:
        "On the occasion of Easter, the whole Zener Benin team wishes you and your loved ones " +
        "a happy celebration.\n" +
        "Our teams remain at your service at the Cotonou head office (Carré 426, Quartier Gbenan) " +
        "and on 01 92 35 00 00. We bring you energy.",
      pt:
        "Por ocasião da Páscoa, toda a equipa da Zener Benim deseja-lhe, a si e aos seus, " +
        "uma feliz celebração.\n" +
        "As nossas equipas continuam ao seu dispor na sede de Cotonou (Carré 426, Quartier Gbenan) " +
        "e pelo 01 92 35 00 00. Levamos-lhe a energia.",
    },
  },
  {
    id: 5,
    titre: {
      fr: "Bon début du mois d'avril",
      en: 'Have a great start to April',
      pt: 'Bom início do mês de abril',
    },
    categorie: { fr: 'Vœux', en: 'Greetings', pt: 'Votos' },
    created_at: '2026-04-01',
    image: '/images/news/zener-avril-2026.jpg',
    poster: true,
    contenu: {
      fr:
        "Zener Bénin vous souhaite un excellent début de mois d'avril.\n" +
        "Société d'énergies — gasoil, super, Jet A1, fuel oil, gaz butane, propane, hydrogène, " +
        "CNG, lubrifiants, bitume, énergies électrique, solaire et éolienne — nous restons à vos " +
        "côtés pour tous vos besoins énergétiques. Nous vous apportons l'énergie.",
      en:
        "Zener Benin wishes you an excellent start to April.\n" +
        "As an energy company — diesel, super, Jet A1, fuel oil, butane, propane, hydrogen, CNG, " +
        "lubricants, bitumen, electric, solar and wind energy — we remain by your side for all " +
        "your energy needs. We bring you energy.",
      pt:
        "A Zener Benim deseja-lhe um excelente início do mês de abril.\n" +
        "Empresa de energias — gasóleo, super, Jet A1, fuelóleo, gás butano, propano, hidrogénio, " +
        "GNC, lubrificantes, betume, energia elétrica, solar e eólica — continuamos ao seu lado " +
        "para todas as suas necessidades energéticas. Levamos-lhe a energia.",
    },
  },
];

// Gamme Enora.bj (Zener Bénin) — 5 formats (3 / 6 / 12,5 / 25 / 50 kg).
// Photos : vraies bouteilles jaunes enora.bj, découpées depuis le visuel
// officiel fourni par le client (public/images/enora/, bannière complète :
// enora-gamme.jpg). Prix du 3kg estimé par extrapolation (pas de référence
// client) — à confirmer ; les autres formats reprennent les prix déjà
// communiqués par le client.
export const boutiqueProducts = [
  { id: 1, name: 'Enora 3Kg', price: '9 900 FCFA', image: '/images/enora/enora-3kg.jpg', category: 'gas' },
  { id: 2, name: 'Enora 6Kg', price: '19 750 FCFA', image: '/images/enora/enora-6kg.jpg', category: 'gas' },
  { id: 3, name: 'Enora 12,5Kg', price: '34 875 FCFA', image: '/images/enora/enora-12-5kg.jpg', category: 'gas' },
  { id: 4, name: 'Enora 25Kg', price: '67 250 FCFA', image: '/images/enora/enora-25kg.jpg', category: 'gas' },
  { id: 5, name: 'Enora 50Kg', price: '104 500 FCFA', image: '/images/enora/enora-50kg.jpg', category: 'gas' },
];

export const testimonials = [
  {
    text: {
      fr:
        "Nous travaillons avec ZENER depuis plusieurs années pour l'approvisionnement de " +
        "notre flotte de véhicules. La qualité du service, la disponibilité des produits " +
        "et le professionnalisme des équipes répondent parfaitement à nos attentes.",
      en:
        "We have worked with ZENER for several years to supply our vehicle fleet. The " +
        "quality of service, product availability and professionalism of the teams " +
        "perfectly meet our expectations.",
      pt: "Trabalhamos com a ZENER há vários anos para o abastecimento da nossa frota de veículos. A qualidade do serviço, a disponibilidade dos produtos e o profissionalismo das equipas correspondem perfeitamente às nossas expectativas.",
    },
    name: 'KOMADAN Josué',
    role: { fr: 'CEO JOSUE THE DESIGNER', en: 'CEO JOSUE THE DESIGNER', pt: "CEO JOSUE THE DESIGNER" },
    image: '/images/testimonial.jpg',
  },
  {
    text: {
      fr:
        "Le professionnalisme des équipes et la disponibilité des produits nous donnent " +
        "entière satisfaction.",
      en:
        "The professionalism of the teams and the availability of products give us " +
        "complete satisfaction.",
      pt: "O profissionalismo das equipas e a disponibilidade dos produtos deixam-nos totalmente satisfeitos.",
    },
    name: 'AKAKPO Mensah',
    role: { fr: 'DIRECTEUR GENERAL', en: 'CHIEF EXECUTIVE OFFICER', pt: "DIRETOR-GERAL" },
    image: '/images/testimonial2.png',
  },
  {
    text: {
      fr: "Un partenaire fiable qui accompagne efficacement notre développement.",
      en: "A reliable partner that effectively supports our growth.",
      pt: "Um parceiro fiável que acompanha eficazmente o nosso desenvolvimento.",
    },
    name: 'KOFFI Mawuli',
    role: { fr: 'RESPONSABLE OPERATIONS', en: 'OPERATIONS MANAGER', pt: "RESPONSÁVEL DE OPERAÇÕES" },
    image: '/images/testimonial3.png',
  },
];
