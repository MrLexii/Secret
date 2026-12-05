export interface PageInfo {
  id: string;          // utilisé dans l'URL et le QR code
  emoji: string;
  indice: string;      // nom de l'indice (visible une fois débloqué)
  accroche: string;    // phrase courte sous le titre
  contenu: string[];   // un élément = un paragraphe
  finale?: boolean;
}

export const PAGES: PageInfo[] = [
  {
    id: 'k7x2q', emoji: '🌍', indice: 'La planète',
    accroche: 'Tout commence quelque part sur la carte.',
    contenu: [
      'Une destination existe, et elle n\'est pas à côté de chez toi.',
      'Pour l\'instant, retiens une seule chose : il va falloir regarder loin.',
      'Garde cette carte précieusement. Les suivantes arriveront.'
    ]
  },
  {
    id: 'm4p9d', emoji: '⏳', indice: 'Le temps',
    accroche: 'Les plus belles choses demandent de la patience.',
    contenu: [
      'Ce voyage ne se prépare pas en un jour, et il ne se révèle pas en une fois.',
      'Chaque occasion spéciale apporte un nouvel élément du puzzle.',
      'Le temps est ton allié : tu n\'as pas besoin de te presser.'
    ]
  },
  {
    id: 'z8w3n', emoji: '🌀', indice: 'Le chemin',
    accroche: 'Ce n\'est pas seulement la destination qui compte.',
    contenu: [
      'Il y a un chemin à parcourir, pas à pas, kilomètre après kilomètre.',
      'Rien ne sert de courir : mais parfois, courir fait partie du plan.',
      'Continue d\'avancer, une étape à la fois.'
    ]
  },
  {
    id: 'b5t6r', emoji: '📄', indice: 'L\'origami',
    accroche: 'Une simple feuille, mille façons de la plier.',
    contenu: [
      'Il faut de la patience, de la précision et de la douceur pour transformer une feuille en quelque chose de beau.',
      'Cet indice vient d\'un pays où l\'on prend le temps de bien faire les choses.',
      'Tu commences peut-être à avoir une idée. Garde-la pour toi.'
    ]
  },
  {
    id: 'h2v7c', emoji: '🚪', indice: 'La porte',
    accroche: 'Certaines portes marquent le début d\'une aventure.',
    contenu: [
      'On ne passe pas une porte comme celle-ci par hasard.',
      'Elle sépare l\'ordinaire de quelque chose de spécial.',
      'Tu es à mi-chemin : la suite est de plus en plus proche.'
    ]
  },
  {
    id: 'q9j4s', emoji: '🌊', indice: 'L\'horizon',
    accroche: 'Là où le ciel rencontre la mer, le soleil se lève en premier.',
    contenu: [
      'Regarde droit devant toi : l\'horizon est plus proche qu\'il n\'y paraît.',
      'Au bout de ce chemin, il y a un lever de soleil qui vaut le détour.',
      'Plus que quelques cartes.'
    ]
  },
  {
    id: 'f3y8l', emoji: '🕰️', indice: 'Le rendez-vous',
    accroche: 'Une date, quelque part, est déjà cochée.',
    contenu: [
      'Un rendez-vous t\'attend, et il ne se manque pas.',
      'La date est fixée. Tu la connaîtras bientôt.',
      'En attendant, prépare-toi : pas seulement tes valises.'
    ]
  },
  {
    id: 'x6u1e', emoji: '📷', indice: 'La photographie',
    accroche: 'Certains instants méritent d\'être gardés pour toujours.',
    contenu: [
      'Ce voyage laissera des souvenirs, et il faudra de la place pour les ranger.',
      'Imagine déjà la photo : le sourire, la fatigue, la fierté.',
      'Il reste deux cartes avant la vérité.'
    ]
  },
  {
    id: 'r1g5a', emoji: '✉️', indice: 'La dernière pièce',
    accroche: 'Le puzzle est presque complet.',
    contenu: [
      'Tu as maintenant presque tous les éléments entre les mains.',
      'Relis tes cartes, remets les indices dans l\'ordre, et essaie de deviner.',
      'La dernière carte contient la réponse. Prends ton temps, respire.',
      'Quand tu es prête, scanne la dernière.'
    ]
  },
  {
    id: 'w7n2o', emoji: '🎟️', indice: 'La révélation',
    accroche: 'Tu as trouvé. Ou presque.',
    finale: true,
    contenu: [
      'Une planète lointaine. Du temps. Un chemin. Une feuille pliée. Une porte. Un horizon. Un rendez-vous. Un souvenir à construire.',
      'Toutes ces pièces mènent au même endroit : Tokyo.',
      'Ton cadeau, c\'est le marathon de Tokyo. 42,195 km dans l\'une des villes les plus incroyables du monde, et un voyage pour y aller.',
      'Date : [à compléter]. Le reste des détails t\'attend en vrai.'
    ]
  },
];