// Static site content — managed through code, not DB
// Pages: about, services, careers, contact, news

export const siteContent = {
  navigation: [
    { href: '/', label: 'Accueil' },
    {
      label: 'Expertises',
      children: [
        { href: '/services', label: 'Nos Services' },
        { href: '/prestations', label: 'Prestations & Tarifs' },
        { href: '/secteurs', label: "Secteurs d'activité" },
        { href: '/realisations', label: 'Réalisations' },
      ],
    },
    { href: '/a-propos', label: 'À propos' },
    { href: '/actualites', label: 'Actualités' },
    { href: '/carrieres', label: 'Carrières' },
  ],
  stats: [
    { value: 20, suffix: '+', label: "Ans d'expérience" },
    { value: 350, suffix: '+', label: 'Projets réalisés' },
    { value: 120, suffix: '+', label: 'Collaborateurs' },
    { value: 100, suffix: '%', label: 'Satisfaction client' },
  ],
  values: [
    { title: 'Excellence', description: 'Nous visons la perfection dans chaque projet, des fondations aux finitions.' },
    { title: 'Innovation', description: 'Nous intégrons les dernières technologies et méthodes de construction.' },
    { title: 'Intégrité', description: 'Transparence totale avec nos clients et partenaires à chaque étape.' },
    { title: 'Durabilité', description: 'Engagement pour des constructions écologiques et économes en énergie.' },
  ],
  services: [
    { title: 'Construction Neuve', description: 'Conception et réalisation de bâtiments résidentiels, commerciaux et industriels clé en main.', slug: 'construction' },
    { title: 'Rénovation & Réhabilitation', description: 'Transformation et mise aux normes de structures existantes.', slug: 'renovation' },
    { title: 'Génie Civil', description: 'Infrastructures complexes nécessitant une expertise technique de pointe.', slug: 'genie-civil' },
    { title: 'VRD & Aménagement', description: 'Voirie, réseaux divers et aménagements extérieurs.', slug: 'vrd-amenagement' },
    { title: 'Construction Durable', description: "Bâtiments écologiques certifiés, économes en énergie.", slug: 'construction-durable' },
    { title: 'Finitions & Décoration', description: 'Prestations haut de gamme pour des finitions exceptionnelles.', slug: 'finitions' },
  ],
  sectors: [
    { slug: 'residentiel', title: 'Résidentiel', description: 'Villas de luxe, résidences haut standing et complexes immobiliers.' },
    { slug: 'commercial', title: 'Commercial', description: "Centres commerciaux, immeubles de bureaux et espaces commerciaux." },
    { slug: 'industriel', title: 'Industriel', description: 'Usines, entrepôts logistiques et plateformes industrielles.' },
    { slug: 'sante', title: 'Santé', description: 'Hôpitaux, cliniques et centres de soins aux normes internationales.' },
    { slug: 'education', title: 'Éducation', description: "Écoles, universités et centres de formation." },
    { slug: 'infrastructure', title: 'Infrastructure', description: 'Ponts, routes, barrages et aménagements urbains.' },
  ],
  articles: [
    { id: 1, slug: 'innovation-construction-durable-2025', title: 'Les innovations qui transforment la construction durable en 2025', excerpt: "Découvrez les dernières avancées technologiques...", category: 'Innovation', date: '2025-06-15' },
    { id: 2, slug: 'livraison-complexe-sportif', title: 'Livraison du nouveau Complexe Sportif Olympique de Marrakech', excerpt: "Un projet d'envergure nationale livré dans les délais...", category: 'Projet', date: '2025-05-20' },
    { id: 3, slug: 'normes-parasismiques-2025', title: 'Nouvelles normes parasismiques : ce qui change', excerpt: 'Le Maroc renforce ses exigences sismiques...', category: 'Réglementation', date: '2025-04-10' },
    { id: 4, slug: 'materiaux-eco-responsables', title: 'Guide des matériaux éco-responsables', excerpt: 'Béton bas carbone, bois lamellé-croisé...', category: 'Guide', date: '2025-03-05' },
    { id: 5, slug: 'prix-excellence-construction', title: "Prince Egyptien remporte le Prix d'Excellence 2025", excerpt: 'Notre projet Villa Lumière a été récompensé...', category: 'Distinction', date: '2025-02-18' },
  ],
  jobs: [
    { title: 'Chef de Projet Construction', location: 'Casablanca', type: 'CDI', experience: '5-10 ans' },
    { title: 'Ingénieur Structure', location: 'Rabat', type: 'CDI', experience: '3-5 ans' },
    { title: 'Conducteur de Travaux', location: 'Marrakech', type: 'CDD', experience: '2-5 ans' },
    { title: 'Architecte Projet', location: 'Casablanca', type: 'CDI', experience: '4-8 ans' },
    { title: 'Technicien Supérieur Génie Civil', location: 'Tanger', type: 'CDI', experience: '2-4 ans' },
  ],
  offices: [
    { city: 'Casablanca (Siège)', address: "123 Boulevard de l'Architecture, 20000", phone: '+33 1 23 45 67 89', email: 'contact@prince-egyptien.com', hours: 'Lun-Ven: 8h-18h' },
    { city: 'Rabat', address: '456 Avenue Mohammed V, 10000', phone: '+33 1 23 45 67 90', email: 'rabat@prince-egyptien.com', hours: 'Lun-Ven: 8h-17h30' },
    { city: 'Marrakech', address: '789 Rue de la Médina, 40000', phone: '+33 1 23 45 67 91', email: 'marrakech@prince-egyptien.com', hours: 'Lun-Ven: 8h30-17h30' },
  ],
  benefits: [
    { title: 'Mutuelle Santé', description: 'Couverture complète pour vous et votre famille' },
    { title: 'Formation Continue', description: 'Programmes de développement professionnel' },
    { title: 'Évolution', description: 'Plans de carrière personnalisés' },
    { title: 'Équipe Solidaire', description: "Culture d'entreprise collaborative" },
  ],
};
