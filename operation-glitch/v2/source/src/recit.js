// Tous les textes du monde. Phrases courtes, mots simples.
export const OUVERTURE = [
  ['Mado, à la radio', "Allô ? Allô ! Enfin quelqu'un. Ici Mado, opératrice du port."],
  ['Mado, à la radio', "Presque tout Internet passe par des câbles au fond de la mer. Le nôtre s'est tu hier soir."],
  ['Mado, à la radio', "Plus de messages, plus de jeux, plus rien. Il faut descendre le rallumer, relais par relais."],
  ['Octet', "Bonjour. Moi, c'est Octet, un petit robot plongeur. J'ai huit bras. Toi, tu as huit doigts et des pouces. On va bien s'entendre."]
];

export const USAGE = {
  f: "La maison de l'index gauche. Une petite bosse aide à la trouver sans regarder.",
  j: "La maison de l'index droit. Elle a aussi une petite bosse.",
  d: "La maison du majeur gauche. Dans les jeux, elle sert souvent à aller à droite.",
  k: 'La maison du majeur droit. Rare en français, mais ton doigt habite ici.',
  e: "La lettre la plus utilisée en français. Dans beaucoup de jeux, elle sert à agir ou à ouvrir.",
  i: "Une voyelle très utile : il, si, dis. Dans certains jeux, elle ouvre l'inventaire.",
  s: "La maison de l'annulaire gauche. Elle met les mots au pluriel. En jeu, elle sert souvent à reculer.",
  l: "La maison de l'annulaire droit. On la tape dans le, la, les, elle.",
  ' ': "La plus longue touche. Elle sépare les mots. Dans les jeux, elle fait souvent sauter.",
  q: "La maison de l'auriculaire gauche. En jeu, elle sert souvent à aller à gauche.",
  m: "La maison de l'auriculaire droit. Sur un clavier français, M est ici, à côté de L.",
  g: "Juste à côté de F. L'index gauche fait un petit pas, puis il rentre.",
  h: "Juste à côté de J. L'index droit fait un petit pas, puis il rentre."
};

// Chaque leçon : le lieu, le pouvoir gagné, ce qu'on entend avant et après.
export const LIEUX = {
  l1: { lieu: 'Le port endormi', pouvoir: 'Grappin', effet: "F et J lancent les bras d'Octet vers une lanterne.", avant: 'Le premier relais est juste sous le port. Deux lanternes, deux touches.', apres: "Une lumière ! Je la vois d'ici. Continue, le câble descend encore." },
  l2: { lieu: 'La forêt de varech', pouvoir: 'Filet', effet: 'D et K attrapent deux fois plus de perles.', avant: 'Ici, les algues cachent des perles. Tes majeurs vont les pêcher.', apres: 'Les balises se rallument une par une. On voit enfin le fond.' },
  l3: { lieu: 'La pente aux balises', pouvoir: 'Éclair', effet: 'E et I déclenchent un grand flash. Il montre ce qui est perdu dans le noir.', avant: 'Deux voyelles. Avec elles, tu vas enfin écrire de vrais mots.', apres: 'Le câble reparle. Des bouts de mots seulement. Mado, tu entends ?' },
  l4: { lieu: 'La baie des épaves', pouvoir: 'Élan', effet: 'S et L donnent un coup de moteur. Le Silence reste derrière.', avant: 'De vieux bateaux sont posés ici. Le noir avance plus vite entre les coques.', apres: 'Mille bateaux sont passés ici. Ce soir, la route est éclairée.' },
  l5: { lieu: 'La grande faille', pouvoir: 'Jet', effet: 'Espace fait un bond au-dessus du vide.', avant: 'Le fond disparaît. Pour passer, il faut sauter : ton pouce sait faire.', apres: "Tu as sauté la faille. Même les gros sous-marins font le tour." },
  l6: { lieu: 'Les cheminées de verre', pouvoir: 'Bulle', effet: 'Q et M gonflent un bouclier d\'air. Il annule une erreur.', avant: "L'eau est chaude, les cheminées fument. Reste léger : les petits doigts travaillent.", apres: 'Tout le bord du clavier est à toi maintenant.' },
  l7: { lieu: 'Le sas des abysses', pouvoir: 'Sonar', effet: 'G et H envoient un son. Un écho sur cinq rapporte des perles.', avant: 'Plus bas, il y a un sas. Il n\'est sur aucun plan.', apres: "Le câble est vivant jusqu'ici. Et ce message… il ne vient pas de chez nous." }
};

// Pendant les pauses : une ligne à lire ou un souffle. On ne tape rien.
export const PAUSES = [
  'Relâche tes épaules. Laisse-les tomber.',
  'Pendant une petite pause, ton cerveau rejoue le geste tout seul.',
  'Octet recharge ses huit bras. Toi, repose tes dix doigts.',
  'Regarde au loin quelques secondes. Tes yeux aussi travaillent.',
  "Mado garde la ligne depuis trente ans. Elle n'a jamais raccroché la première.",
  "Un octet, en informatique, c’est huit bits. Octet a huit bras : facile à retenir.",
  'Ouvre les mains, puis ferme-les doucement.',
  'Aller lentement aujourd\'hui, c\'est aller vite plus tard.',
  "Un câble sous la mer est gros comme un tuyau d'arrosage.",
  'Tes poignets flottent. Ils ne s\'appuient pas quand tu tapes.'
];

// Un message arrive par le câble. On ne lit que les lettres déjà apprises.
const MESSAGE = 'je glisse le long des fils. ne me fuis pas.';
export const message = acquis => {
  const s = new Set(acquis);
  return [...MESSAGE].map(c => (/[a-z ]/.test(c) && !s.has(c) ? '▒' : c === ' ' ? ' ' : c.toUpperCase())).join('');
};

export const OBJETS = {
  balise: ['Balise lampion', "Elle clignote pour montrer la route."],
  planeur: ['Planeur des fonds', 'Il avance sans bruit, avec très peu de batterie.'],
  helice: ['Hélice perdue', 'Elle tourne encore. Le courant la pousse.'],
  ballon: ['Ballon-sonde', "Il mesure la profondeur et la chaleur de l'eau."],
  capsule: ['Capsule postale', 'Il y a un message dedans. L’étiquette est effacée.']
};
export const PLUS = {
  lanterne: ['Lanterne', 'Tu vois plus loin dans le noir.'],
  filet: ['Filet fin', 'Tu gagnes plus de perles.'],
  palmes: ['Moteur', "Tu pars avec plus d'avance."]
};
export const PRIX = [40, 90, 160];
