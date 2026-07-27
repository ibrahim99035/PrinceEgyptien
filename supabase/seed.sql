-- =============================================================
-- SEED: Le Prince Egyptien — Complete Project Data
-- Paste this into your Supabase Dashboard SQL Editor and run
-- =============================================================

-- First run the migration (create tables + RLS)
-- then insert seed data below

-- =============================================================
-- CATEGORIES
-- =============================================================
INSERT INTO public.project_categories (slug, label_fr, icon, sort_order) VALUES
  ('residentiel', 'Résidentiel', 'Building2', 1),
  ('commercial', 'Commercial', 'Warehouse', 2),
  ('industriel', 'Industriel', 'Factory', 3),
  ('infrastructure', 'Infrastructure', 'TreePine', 4),
  ('sante', 'Santé', 'Hospital', 5),
  ('education', 'Éducation', 'BookOpen', 6),
  ('hotellerie', 'Hôtellerie', 'Hotel', 7);

-- =============================================================
-- PROJECTS
-- =============================================================
INSERT INTO public.projects (id, slug, title, subtitle, category_id, status, is_featured, location_city, location_country, latitude, longitude, client_name, client_confidential, completion_year, duration_months, budget_range, budget_visible, surface_area_m2, scope_summary, scope_full, challenges, solutions, materials_used, equipment_used, outcome, view_count, sort_order, meta_title, meta_description, published_at) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'villa-lumiere', 'Villa Lumière', 'Une résidence d''exception face à l''océan', (SELECT id FROM project_categories WHERE slug = 'residentiel'), 'published', true, 'Casablanca', 'Maroc', 33.5731, -7.5898, 'Famille El Bakkali', false, 2024, 18, '8M - 12M DH', true, 1200, 'Construction d''une villa luxueuse avec vue panoramique et piscine à débordement.',
   'La Villa Lumière est un chef-d''œuvre d''architecture contemporaine située sur les hauteurs de Casablanca. Conçue pour offrir une expérience de vie exceptionnelle, cette résidence de 1 200 m² allie luxe discret, innovation technique et respect de l''environnement. Le projet intègre des matériaux nobles — pierre naturelle, bois exotique, verre — et des technologies de pointe en matière d''efficacité énergétique. Chaque espace a été pensé pour créer une fluidité parfaite entre l''intérieur et l''extérieur, avec de vastes baies vitrées qui s''ouvrent sur une terrasse panoramique et une piscine à débordement suspendue.',
   'Le terrain en pente raide a nécessité des fondations spéciales avec des pieux forés ancrés dans le roc à 25 mètres de profondeur. L''intégration de la piscine suspendue a représenté un défi structural majeur. Le respect des normes parasismiques les plus strictes a imposé des renforcements spécifiques. La logistique en zone urbaine dense a compliqué l''approvisionnement en matériaux lourds.',
   'Nous avons conçu un système de pieux forés de 800 mm de diamètre atteignant le substratum rocheux. La piscine a été préfabriquée en acier Corten et positionnée par grue mobile de 200 tonnes. Des amortisseurs sismiques à fluide visqueux ont été installés aux points stratégiques de la structure. Un plan logistique avec livraisons nocturnes et stockage externalisé a été mis en place.',
   ARRAY['Béton Armé Haute Performance', 'Verre Feuilleté', 'Bois Exotique Iroko', 'Pierre Naturelle', 'Acier Corten', 'Marbre Italien'],
   ARRAY['Grue Mobile 200T', 'Pompe à Béton', 'Nacelle', 'Plateforme Vibrante', 'Scanner 3D'],
   'Un chef-d''œuvre architectural qui a valu à Le Prince Egyptien le Prix d''Excellence de la Construction 2025. Le client a exprimé une satisfaction totale, saluant la qualité des finitions et le respect exemplaire des délais.',
   1240, 1, 'Villa Lumière - Construction Villa Luxe Casablanca', 'Découvrez la Villa Lumière, une résidence de luxe de 1200 m² construite par Le Prince Egyptien à Casablanca.', '2025-07-20'),

  ('a0000000-0000-0000-0000-000000000002', 'tour-eco-avenir', 'Tour Éco-Avenir', 'L''excellence durable au cœur de la capitale', (SELECT id FROM project_categories WHERE slug = 'commercial'), 'published', true, 'Rabat', 'Maroc', 34.0209, -6.8416, 'Groupe Eco-Immo', false, 2025, 24, '45M - 60M DH', false, 8500, 'Tour commerciale futuriste intégrant des jardins verticaux et une architecture à énergie positive.',
   'La Tour Éco-Avenir est un immeuble de bureaux de 25 étages qui redéfinit les standards de la construction durable au Maroc. Premier bâtiment à énergie positive du pays, elle produit plus d''énergie qu''elle n''en consomme grâce à ses 3 000 m² de panneaux photovoltaïques et son système géothermique innovant. Les façades sont habillées de jardins verticaux qui améliorent la qualité de l''air et l''isolation thermique. Le hall d''entrée de 15 mètres de hauteur est un espace monumental baigné de lumière naturelle.',
   'Atteindre le standard "énergie positive" sous le climat marocain a nécessité des solutions techniques inédites. La structure en porte-à-faux du 15e étage (jutant de 12 mètres) a posé des défis structurels complexes. L''intégration des jardins verticaux sur une façade vitrée a exigé un système d''irrigation et de drainage spécial.',
   'Développement d''un système de façades photovoltaïques intégrées (BIPV) avec rendement optimal. Utilisation de la méthode de construction "top-down" pour le porte-à-faux, avec vérins hydrauliques synchronisés. Mise en place d''un système hydroponique automatisé pour les jardins verticaux avec récupération des eaux grises.',
   ARRAY['Béton Bas Carbone', 'Verre Photovoltaïque', 'Acier Recyclé', 'Bois Lamellé-Croisé', 'Végétation Méditerranéenne'],
   ARRAY['Grue à Tour', 'Bétonnière Automatisée', 'Système d''Irrigation Intelligent', ' drones de chantier'],
   'Premier bâtiment à énergie positive du Maroc. Certification BREEAM Outstanding. Réduction de 65% de l''empreinte carbone par rapport à un immeuble conventionnel.',
   890, 2, 'Tour Éco-Avenir - Immeuble Bureaux Durable Rabat', 'La Tour Éco-Avenir : 25 étages, énergie positive, jardins verticaux. Une réalisation Le Prince Egyptien à Rabat.', '2025-07-15'),

  ('a0000000-0000-0000-0000-000000000003', 'residence-azur', 'Résidence Azur', 'Le luxe paisible au cœur de l''oasis', (SELECT id FROM project_categories WHERE slug = 'residentiel'), 'published', true, 'Marrakech', 'Maroc', 31.6295, -7.9811, 'Promo-Palm SARL', false, 2023, 22, '25M - 35M DH', true, 4500, 'Complexe résidentiel haut de gamme avec 12 villas et espaces communs paysagers.',
   'La Résidence Azur est un ensemble résidentiel exclusif de 12 villas situé dans le prestigieux quartier de l''Ourika à Marrakech. Chaque villa de 350 m² dispose de 5 suites, d''une piscine privée et d''un jardin andalou. Le complexe offre des espaces communs somptueux : spa, salle de sport, piscine olympique et un jardin botanique de 2 000 m².',
   'Le terrain argileux a nécessité des études géotechniques approfondies et des fondations spéciales. La construction en pleine zone touristique imposait des nuisances sonores et visuelles minimales. L''intégration des 12 villas dans un style architectural cohérent tout en offrant une identité propre à chacune.',
   'Réalisation de 48 pieux forés de 20 mètres de profondeur. Mise en place d''un plan d''exécution par phases avec isolation acoustique des zones de travail. Conception d''un "cahier des charges modulaire" offrant 3 styles architecturaux déclinables.',
   ARRAY['Béton Imprimé', 'Pierre de Marrakech', 'Terre Cuite', 'Bois de Cèdre', 'Zellige'],
   ARRAY['Mini-Pelle', 'Compacteur', 'Niveleuse', 'Camion Toupie'],
   '100% des villas vendues avant livraison. Prix moyen de 5,8M DH par villa. Satisfaction client mesurée à 9,2/10.',
   567, 3, 'Résidence Azur - Villas Luxe Marrakech', 'Résidence Azur : 12 villas de luxe avec piscine et jardin à Marrakech par Le Prince Egyptien.', '2024-07-10'),

  ('a0000000-0000-0000-0000-000000000004', 'centre-sante-med', 'Centre de Santé Med', 'L''excellence médicale dans un cadre apaisant', (SELECT id FROM project_categories WHERE slug = 'sante'), 'published', false, 'Tanger', 'Maroc', 35.7673, -5.7998, 'Ministère de la Santé', false, 2024, 20, '35M - 50M DH', false, 6800, 'Hôpital de pointe de 200 lits avec blocs opératoires intelligents et imagerie médicale de dernière génération.',
    NULL, NULL, NULL, NULL, NULL, NULL, 234, 4, 'Centre de Santé Med - Hôpital Pointe Tanger', 'Centre hospitalier de 200 lits construit par Le Prince Egyptien à Tanger.', '2024-07-05'),

  ('a0000000-0000-0000-0000-000000000005', 'pont-moulay-idriss', 'Pont Moulay Idriss', 'Une prouesse technique au service du royaume', (SELECT id FROM project_categories WHERE slug = 'infrastructure'), 'published', false, 'Fès', 'Maroc', 34.0333, -5.0000, 'Ministère de l''Équipement', false, 2023, 36, '120M - 150M DH', false, 0, 'Pont à haubans de 800 mètres reliant les deux rives de la vallée de l''Oued Fès.',
    NULL, NULL, NULL, NULL, NULL, NULL, 1890, 5, 'Pont Moulay Idriss - Infrastructure Fès', 'Le Pont Moulay Idriss : 800m de pont à haubans à Fès par Le Prince Egyptien.', '2023-11-20'),

  ('a0000000-0000-0000-0000-000000000006', 'complexe-sportif-olympique', 'Complexe Sportif Olympique', 'Le temple du sport marocain', (SELECT id FROM project_categories WHERE slug = 'infrastructure'), 'published', true, 'Marrakech', 'Maroc', 31.6295, -7.9811, 'Ministère des Sports', false, 2025, 30, '200M - 280M DH', false, 45000, 'Stade multifonction de 45 000 places avec toiture rétractable et écran géant LED 360°.',
    NULL, NULL, NULL, NULL, NULL, NULL, 3456, 6, 'Complexe Sportif Olympique Marrakech', 'Stade de 45000 places avec toit rétractable construit par Le Prince Egyptien à Marrakech.', '2025-06-01'),

  ('a0000000-0000-0000-0000-000000000007', 'hotel-royal-riad', 'Hôtel Royal Riad', 'Le luxe authentique revisité', (SELECT id FROM project_categories WHERE slug = 'hotellerie'), 'published', false, 'Marrakech', 'Maroc', 31.6244, -7.9885, 'Groupe Royal Hôtels', true, 2024, 16, '60M - 80M DH', false, 3200, 'Hôtel 5 étoiles de 45 suites alliant architecture traditionnelle marocaine et modernité.',
    NULL, NULL, NULL, NULL, NULL, NULL, 789, 7, 'Hôtel Royal Riad - Hôtel Luxe Marrakech', 'Hôtel 5 étoiles de 45 suites à Marrakech par Le Prince Egyptien.', '2024-12-01');

-- =============================================================
-- PROJECT MEDIA
-- =============================================================
INSERT INTO public.project_media (id, project_id, storage_path, media_type, alt_text_fr, caption_fr, is_cover, sort_order, width, height) VALUES
  -- Villa Lumière
  ('b0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/exterieur-face.jpg', 'image', 'Villa Lumière vue de face', 'Façade principale avec jardin paysager', true, 1, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/piscine.jpg', 'image', 'Piscine à débordement', 'Piscine suspendue avec vue panoramique', false, 2, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000003', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/salon.jpg', 'image', 'Salon principal vue mer', 'Salon avec baies vitrées ouvrant sur l''océan', false, 3, 1920, 2560),
  ('b0000000-0000-0000-0000-000000000004', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/jardin.jpg', 'image', 'Jardin méditerranéen', 'Jardin paysager de 500 m²', false, 4, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000005', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/terrasse.jpg', 'image', 'Terrasse panoramique', 'Terrasse avec mobilier design et vue dégagée', false, 5, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000006', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/salle-bain.jpg', 'image', 'Salle de bain principale', 'Salle de bain en marbre italien avec douche à l''italienne', false, 6, 1280, 1920),
  ('b0000000-0000-0000-0000-000000000007', 'a0000000-0000-0000-0000-000000000001', 'villa-lumiere/avant-apres-terrain.jpg', 'image', 'Terrain avant construction', 'Vue du terrain avant le début des travaux', false, 7, 1920, 1280),

  -- Tour Éco-Avenir
  ('b0000000-0000-0000-0000-000000000008', 'a0000000-0000-0000-0000-000000000002', 'tour-eco-avenir/façade-verticale.jpg', 'image', 'Façade avec jardins verticaux', 'Façade est avec jardins verticaux intégrés', true, 1, 1920, 2560),
  ('b0000000-0000-0000-0000-000000000009', 'a0000000-0000-0000-0000-000000000002', 'tour-eco-avenir/hall.jpg', 'image', 'Hall d''entrée monumental', 'Hall de 15m de hauteur avec éclairage naturel', false, 2, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000010', 'a0000000-0000-0000-0000-000000000002', 'tour-eco-avenir/toit-terrasse.jpg', 'image', 'Toit terrasse avec panneaux solaires', 'Toit équipé de panneaux photovoltaïques', false, 3, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000011', 'a0000000-0000-0000-0000-000000000002', 'tour-eco-avenir/bureau-type.jpg', 'image', 'Bureau open space', 'Espace de travail lumineux avec vue', false, 4, 1920, 1280),

  -- Résidence Azur
  ('b0000000-0000-0000-0000-000000000012', 'a0000000-0000-0000-0000-000000000003', 'residence-azur/vue-aerienne.jpg', 'image', 'Vue aérienne du complexe', 'Vue drone des 12 villas et espaces communs', true, 1, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000013', 'a0000000-0000-0000-0000-000000000003', 'residence-azur/villa-type.jpg', 'image', 'Villa type vue jardin', 'Une des villas avec jardin privatif', false, 2, 1920, 1280),
  ('b0000000-0000-0000-0000-000000000014', 'a0000000-0000-0000-0000-000000000003', 'residence-azur/piscine-commune.jpg', 'image', 'Piscine olympique', 'Piscine commune de 25 mètres', false, 3, 1920, 1280);
  -- Insert cover_image_id and og_image_id for Villa Lumière
  UPDATE public.projects SET cover_image_id = 'b0000000-0000-0000-0000-000000000001', og_image_id = 'b0000000-0000-0000-0000-000000000001' WHERE slug = 'villa-lumiere';
  UPDATE public.projects SET cover_image_id = 'b0000000-0000-0000-0000-000000000008', og_image_id = 'b0000000-0000-0000-0000-000000000008' WHERE slug = 'tour-eco-avenir';
  UPDATE public.projects SET cover_image_id = 'b0000000-0000-0000-0000-000000000012', og_image_id = 'b0000000-0000-0000-0000-000000000012' WHERE slug = 'residence-azur';

-- =============================================================
-- PROJECT TIMELINE PHASES
-- =============================================================
INSERT INTO public.project_timeline_phases (project_id, phase_label_fr, phase_order, start_date, end_date, description_fr) VALUES
  -- Villa Lumière
  ('a0000000-0000-0000-0000-000000000001', 'Étude et Conception', 1, '2022-06-01', '2022-09-30', 'Études géotechniques, relevés topographiques et conception architecturale complète avec rendus 3D.'),
  ('a0000000-0000-0000-0000-000000000001', 'Terrassement et Fondations', 2, '2022-10-01', '2023-01-31', 'Excavation du terrain, forage des pieux de 25 mètres et réalisation des fondations spéciales.'),
  ('a0000000-0000-0000-0000-000000000001', 'Structure Béton', 3, '2023-02-01', '2023-08-31', 'Construction de la structure en béton armé sur 3 niveaux avec intégration des ACMV.'),
  ('a0000000-0000-0000-0000-000000000001', 'Second Œuvre', 4, '2023-09-01', '2024-03-31', 'Façades vitrées, isolation thermique, électricité, plomberie, climatisation et domotique.'),
  ('a0000000-0000-0000-0000-000000000001', 'Finitions et Aménagements', 5, '2024-04-01', '2024-08-31', 'Menuiserie intérieure, revêtements, piscine, aménagement paysager et décoration intérieure.'),
  -- Tour Éco-Avenir
  ('a0000000-0000-0000-0000-000000000002', 'Conception et Permis', 1, '2023-01-01', '2023-04-30', 'Conception architecturale et études d''impact environnemental. Obtention du permis de construire.'),
  ('a0000000-0000-0000-0000-000000000002', 'Infrastructure et Sous-Sol', 2, '2023-05-01', '2023-09-30', 'Excavation sur 4 niveaux de sous-sol et réalisation du radier général.'),
  ('a0000000-0000-0000-0000-000000000002', 'Structure Métallique', 3, '2023-10-01', '2024-06-30', 'Montage de la structure métallique et des planchers collaborants sur 25 étages.'),
  ('a0000000-0000-0000-0000-000000000002', 'Façades et Énergie', 4, '2024-07-01', '2025-01-31', 'Installation des façades photovoltaïques, jardins verticaux et systèmes énergétiques.'),
  ('a0000000-0000-0000-0000-000000000002', 'Livraison', 5, '2025-02-01', '2025-06-30', 'Aménagements intérieurs, tests des systèmes, commissioning et livraison.'),
  -- Résidence Azur
  ('a0000000-0000-0000-0000-000000000003', 'Études Préliminaires', 1, '2021-09-01', '2021-12-31', 'Études de sol, conception urbaine et permis de lotir.'),
  ('a0000000-0000-0000-0000-000000000003', 'VRD et Fondations', 2, '2022-01-01', '2022-06-30', 'Voirie et réseaux divers, fondations des 12 villas et espaces communs.'),
  ('a0000000-0000-0000-0000-000000000003', 'Construction Villas', 3, '2022-07-01', '2023-06-30', 'Construction simultanée des 12 villas par lots de 4.'),
  ('a0000000-0000-0000-0000-000000000003', 'Espaces Communs', 4, '2023-07-01', '2023-12-31', 'Piscine olympique, spa, salle de sport et jardin botanique.'),
  ('a0000000-0000-0000-0000-000000000003', 'Finitions et Livraison', 5, '2024-01-01', '2024-04-30', 'Finitions intérieures, aménagements paysagers et livraison aux propriétaires.');

-- =============================================================
-- PROJECT STATS
-- =============================================================
INSERT INTO public.project_stats (project_id, label_fr, value, unit, icon, sort_order) VALUES
  -- Villa Lumière
  ('a0000000-0000-0000-0000-000000000001', 'Superficie', 1200, 'm²', 'Maximize', 1),
  ('a0000000-0000-0000-0000-000000000001', 'Durée', 18, 'mois', 'Calendar', 2),
  ('a0000000-0000-0000-0000-000000000001', 'Ouvriers', 150, '+', 'HardHat', 3),
  ('a0000000-0000-0000-0000-000000000001', 'Étages', 3, '', 'Building2', 4),
  -- Tour Éco-Avenir
  ('a0000000-0000-0000-0000-000000000002', 'Superficie', 8500, 'm²', 'Maximize', 1),
  ('a0000000-0000-0000-0000-000000000002', 'Étages', 25, '', 'Building2', 2),
  ('a0000000-0000-0000-0000-000000000002', 'Panneaux Solaires', 3000, 'm²', 'Zap', 3),
  ('a0000000-0000-0000-0000-000000000002', 'Arbres Plantés', 450, '+', 'Leaf', 4),
  -- Résidence Azur
  ('a0000000-0000-0000-0000-000000000003', 'Villas', 12, '', 'Building2', 1),
  ('a0000000-0000-0000-0000-000000000003', 'Superficie', 4500, 'm²', 'Maximize', 2),
  ('a0000000-0000-0000-0000-000000000003', 'Durée', 22, 'mois', 'Calendar', 3),
  ('a0000000-0000-0000-0000-000000000003', 'Jardin', 2000, 'm²', 'Leaf', 4);

-- =============================================================
-- RELATED PROJECTS
-- =============================================================
INSERT INTO public.project_related (project_id, related_project_id) VALUES
  ('a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000003'),
  ('a0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000007'),
  ('a0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000005'),
  ('a0000000-0000-0000-0000-000000000002', 'a0000000-0000-0000-0000-000000000004');
