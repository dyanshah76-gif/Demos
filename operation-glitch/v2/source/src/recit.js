// Tous les textes du monde. Phrases courtes, mots simples.
export const OUVERTURE = [
  ['Mado, à la radio', "Allô ? Allô ! Enfin quelqu'un. Ici Mado, opératrice du port."],
  ['Mado, à la radio', "Presque tout Internet passe par des câbles au fond de la mer. Le nôtre s'est tu hier soir."],
  ['Mado, à la radio', "Plus de messages, plus de jeux, plus rien. Il faut descendre le rallumer, relais par relais."],
  ['Octet', "Bonjour. Moi, c'est Octet. J'ai huit bras. Toi, tu as huit doigts et des pouces. On va bien s'entendre."]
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
  l2: { lieu: 'La forêt de varech', pouvoir: 'Filet', effet: 'D et K attrapent deux fois plus de perles.', avant: 'Ici, les algues cachent des perles. Tes majeurs vont les pêcher.', apres: 'Les poissons reviennent. Ils aiment la lumière, comme nous.' },
  l3: { lieu: 'La pente aux méduses', pouvoir: 'Éclair', effet: 'E et I font un grand éclair. Il montre ce qui se cache.', avant: 'Deux voyelles. Avec elles, tu vas enfin écrire de vrais mots.', apres: 'Le câble reparle. Des bouts de mots seulement. Mado, tu entends ?' },
  l4: { lieu: 'Le cimetière des bateaux', pouvoir: 'Élan', effet: 'S et L repoussent le Silence derrière toi.', avant: 'De vieux bateaux dorment ici. Le noir avance plus vite entre les coques.', apres: 'Mille marins sont passés ici. Ce soir, ils ont de la lumière.' },
  l5: { lieu: 'La grande faille', pouvoir: 'Jet', effet: 'Espace fait un bond au-dessus du vide.', avant: 'Le fond disparaît. Pour passer, il faut sauter : ton pouce sait faire.', apres: "Tu as sauté la faille. Même les anciens faisaient le tour." },
  l6: { lieu: 'Les cheminées de verre', pouvoir: 'Bulle', effet: 'Q et M fabriquent une bulle. Elle annule une erreur.', avant: "L'eau est chaude, les cheminées fument. Reste léger : les petits doigts travaillent.", apres: 'Tout le bord du clavier est à toi maintenant.' },
  l7: { lieu: 'La porte des abysses', pouvoir: 'Sonar', effet: 'G et H font sonner la roche. Parfois, elle répond.', avant: 'Plus bas, il y a une porte. Personne ne sait qui l\'a posée là.', apres: "Le câble est vivant jusqu'ici. Et ce message… il ne vient pas de chez nous." }
};

// Pendant les pauses : une ligne à lire ou un souffle. On ne tape rien.
export const PAUSES = [
  'Relâche tes épaules. Laisse-les tomber.',
  'Pendant une petite pause, ton cerveau rejoue le geste tout seul.',
  'Octet dort huit minutes par bras. Il dit que ça compte.',
  'Regarde au loin quelques secondes. Tes yeux aussi travaillent.',
  "Mado garde la ligne depuis trente ans. Elle n'a jamais raccroché la première.",
  "Une pieuvre a trois cœurs. Octet dit qu'il en garde un pour toi.",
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

export const BETES = {
  meduse: ['Méduse lampion', "Elle s'allume quand on tape sans trembler."],
  raie: ['Raie papier', 'Elle plane. Elle ne bat des ailes que si on la regarde.'],
  nautile: ['Nautile patient', 'Il recule pour avancer. Octet le trouve très sage.'],
  lune: ['Poisson-lune', 'Rond, lent, content. Il suit toujours la bonne lumière.'],
  calmar: ['Calmar facteur', 'Il porte des messages. Il ne dit jamais de qui.']
};
export const PLUS = {
  lanterne: ['Lanterne', 'Tu vois plus loin dans le noir.'],
  filet: ['Filet fin', 'Tu gagnes plus de perles.'],
  palmes: ['Palmes', "Tu pars avec plus d'avance."]
};
export const PRIX = [40, 90, 160];
