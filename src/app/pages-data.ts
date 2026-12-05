export interface PageInfo {
  id: string;      // utilisé dans l'URL et le QR code
  titre: string;
  contenu: string;
}

export const PAGES: PageInfo[] = [
  { id: 'k7x2q', titre: 'Page 1',  contenu: 'Texte de la page 1...' },
  { id: 'm4p9d', titre: 'Page 2',  contenu: 'Texte de la page 2...' },
  { id: 'z8w3n', titre: 'Page 3',  contenu: 'Texte de la page 3...' },
  { id: 'b5t6r', titre: 'Page 4',  contenu: 'Texte de la page 4...' },
  { id: 'h2v7c', titre: 'Page 5',  contenu: 'Texte de la page 5...' },
  { id: 'q9j4s', titre: 'Page 6',  contenu: 'Texte de la page 6...' },
  { id: 'f3y8l', titre: 'Page 7',  contenu: 'Texte de la page 7...' },
  { id: 'x6u1e', titre: 'Page 8',  contenu: 'Texte de la page 8...' },
  { id: 'r1g5a', titre: 'Page 9',  contenu: 'Texte de la page 9...' },
  { id: 'w7n2o', titre: 'Page 10', contenu: 'Texte de la page 10...' },
];