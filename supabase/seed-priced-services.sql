-- Seed: Priced Services
INSERT INTO public.priced_services (slug, title_fr, description_fr, price, price_unit, price_per, category, features, is_featured, sort_order) VALUES
  ('construction-villa-luxe', 'Construction Villa de Luxe', 'Conception et réalisation complète de villas haut de gamme avec matériaux nobles et finitions d''exception.', 8500, 'DH', 'm²', 'Construction Neuve', ARRAY['Étude architecturale personnalisée', 'Matériaux haut de gamme', 'Domotique intégrée', 'Piscine & aménagement paysager', 'Garantie décennale'], true, 1),
  ('construction-immeuble', 'Construction Immeuble de Bureaux', 'Construction d''immeubles commerciaux et de bureaux aux normes internationales.', 6500, 'DH', 'm²', 'Construction Neuve', ARRAY['Structure béton/métallique', 'Façades vitrées', 'Climatisation centrale', 'Parking souterrain', 'Certification BREEAM'], true, 2),
  ('renovation-complete', 'Rénovation Complète', 'Rénovation intégrale de biens résidentiels et commerciaux.', 3500, 'DH', 'm²', 'Rénovation', ARRAY['Démolition & évacuation', 'Mise aux normes électriques', 'Plomberie complète', 'Revêtements & peinture', 'Menuiserie intérieure'], false, 3),
  ('renovation-facade', 'Rénovation de Façade', 'Rafraîchissement et isolation des façades extérieures.', 1200, 'DH', 'm²', 'Rénovation', ARRAY['Nettoyage haute pression', 'Isolation thermique', 'Enduit décoratif', 'Peinture façade', 'Garantie 5 ans'], false, 4),
  ('etude-geotechnique', 'Étude Géotechnique', 'Analyse complète du sol pour tout projet de construction.', 25000, 'DH', 'forfait', 'Études', ARRAY['Sondage carotté', 'Essais pressionnétriques', 'Rapport géotechnique', 'Recommandations fondations', 'Délai: 2 semaines'], true, 5),
  ('etude-structure', 'Étude de Structure', 'Dimensionnement et calcul de structure pour bâtiments.', 45000, 'DH', 'forfait', 'Études', ARRAY['Calcul béton armé', 'Calcul charpente métallique', 'Plans d''exécution', 'Note de calcul', 'Délai: 3 semaines'], false, 6),
  ('viabilisation-terrain', 'Viabilisation de Terrain', 'Raccordement aux réseaux et aménagement de terrains constructibles.', 800, 'DH', 'm²', 'VRD', ARRAY['Raccordement eau & électricité', 'Assainissement', 'Voirie', 'Éclairage public', 'Permis de construire inclus'], false, 7),
  ('piscine-infinity', 'Piscine à Débordement', 'Construction de piscines à débordement sur mesure.', 350000, 'DH', 'forfait', 'Aménagement', ARRAY['Filtration haute performance', 'Chauffage solaire', 'Couverture automatique', 'Éclairage LED', 'Garantie 10 ans'], true, 8),
  ('jardin-paysager', 'Aménagement Paysager', 'Création et aménagement d''espaces verts et jardins.', 500, 'DH', 'm²', 'Aménagement', ARRAY['Étude paysagère', 'Système d''irrigation', 'Végétation méditerranéenne', 'Éclairage extérieur', 'Terrasse bois'], false, 9),
  ('installation-solaire', 'Installation Panneaux Solaires', 'Installation de systèmes photovoltaïques pour particuliers et professionnels.', 120000, 'DH', 'forfait', 'Énergie', ARRAY['Panneaux monocristallins', 'Onduleur haute performance', 'Batterie de stockage', 'Suivi consommation', 'Prime à l''autoconsommation'], true, 10)
ON CONFLICT (slug) DO UPDATE SET
  title_fr = EXCLUDED.title_fr,
  description_fr = EXCLUDED.description_fr,
  price = EXCLUDED.price,
  price_unit = EXCLUDED.price_unit,
  price_per = EXCLUDED.price_per,
  category = EXCLUDED.category,
  features = EXCLUDED.features,
  is_featured = EXCLUDED.is_featured,
  is_active = true,
  sort_order = EXCLUDED.sort_order;
