export interface PageInfo {
  id: string;          // utilisé dans l'URL et le QR code
  indice: string;      // nom de l'indice (visible une fois débloqué)
  accroche: string;    // phrase courte sous le titre
  contenu: string[];   // un élément = un paragraphe
  finale?: boolean;
  video?: string;
  poster?: string;
  fond?: string;
}

export const PAGES: PageInfo[] = [
  {
    id: 'k7x2q', indice: 'La planète',
    video: 'videos/terre.mp4',
    poster: 'images/terre.jpg',
    accroche: 'Tout commence quelque part sur la carte.',
    contenu: [
      'Une destination existe, et elle n\'est pas à côté de chez toi.',
      'Pour l\'instant, retiens une seule chose : il va falloir regarder loin.',
      'Tu n\'as pas besoin de savoir où tu vas, mais tu dois savoir que tu y vas.'
    ]
  },
  {
    id: 'm4p9d', indice: 'Le temps',
    fond: 'sablier',
    accroche: 'Les plus belles choses demandent de la patience.',
    contenu: [
      'Ce voyage ne se prépare pas en un jour, et il ne se révèle pas en une fois.',
      'Chaque occasion spéciale apporte un nouvel élément du puzzle.',
      'Le temps est ton allié : tu n\'as pas besoin de te presser.'
    ]
  },
  {
    id: 'z8w3n', indice: 'Le chemin',
    video: 'videos/chemin.mp4',
    poster: 'images/chemin.jpg',
    accroche: 'Ce n\'est pas seulement la destination qui compte.',
    contenu: [
      'Il y a un chemin à parcourir, pas à pas, kilomètre après kilomètre.',
      'Tantôt droits, tantôt tordus, mais ils mènent toujours quelque part.',
      'Continue d\'avancer, une étape à la fois.'
    ]
  },
  {
    id: 'b5t6r', indice: 'L\'origami',
    fond: 'origami',
    accroche: 'Une simple feuille, mille façons de la plier.',
    contenu: [
      'Il faut de la patience, de la précision et de la douceur.',
      'Chaque pli est un pas vers la forme finale.',
      'Ne te précipite pas : prends le temps de bien faire chaque étape.'
    ]
  },
  {
    id: 'h2v7c', indice: 'La porte',
    accroche: 'Certaines portes marquent le début d\'une aventure.',
    contenu: [
      'On ne passe pas une porte comme celle-ci par hasard.',
      'Elle sépare l\'ordinaire de quelque chose de spécial.',
      'Tu franchiras un seuil qui te mènera vers une expérience unique.'
    ]
  },
  {
    id: 'q9j4s', indice: 'L\'horizon',
    accroche: 'Là où le ciel rencontre la mer, le soleil se lève en premier.',
    contenu: [
      'Regarde droit devant toi : l\'horizon est plus proche qu\'il n\'y paraît.',
      'Devant tes yeux, il y a un lever de soleil qui vaut le détour.',
      'Même si tu ne le vois pas encore, il est là, bientôt prêt à t\'accueillir.'
    ]
  },
  {
    id: 'f3y8l', indice: 'Le rendez-vous',
    accroche: 'Une date, quelque part, est déjà cochée.',
    contenu: [
      'Un rendez-vous t\'attend, et il ne se manque pas.',
      'La date est fixée. Tu la connaîtras bientôt.',
      'En attendant, prépare-toi et bloque ton agenda'
    ]
  },
  {
    id: 'x6u1e', indice: 'La photographie',
    accroche: 'Certains instants méritent d\'être gardés pour toujours.',
    contenu: [
      'Ce qui t\'attend laissera des souvenirs, et il faudra de la place pour les ranger.',
      'Imagine déjà la photo : le sourire, la fatigue, la fierté, la joie.',
      'Et surtout n\'oublie pas de profiter de chaque instant, car il passera vite.'
    ]
  },
  {
    id: 'r1g5a', indice: 'La dernière pièce',
    accroche: 'Le puzzle est presque complet.',
    contenu: [
      'Tu as maintenant presque tous les éléments entre les mains.',
      'Relis tes cartes, remets les indices dans l\'ordre, et essaie de deviner.',
      'La dernière carte contient la réponse, mais elle se mérite, encore un peu de patience.'
    ]
  },
  {
    id: 'w7n2o', indice: 'La révélation',
    accroche: 'Tu as trouvé. Ou presque.',
    finale: true,
    contenu: [
      'Une planète lointaine. Du temps. Un chemin. Une feuille pliée. Une porte. Un horizon. Un rendez-vous. Un souvenir à construire.',
      'Toutes ces pièces mènent au même endroit : Tokyo.',
      'Un marathon, 42,195 km dans l\'une des villes les plus incroyables du monde, et un voyage pour y aller.',
      'Avec moi, à cette date : [à compléter], pour une durée de 10 jours (même si ca risque d\'être plus).'
    ]
  },
];