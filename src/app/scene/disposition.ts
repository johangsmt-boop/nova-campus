// Disposition du NOVA Studio 16 × 12 m, couloir et salle de cours (nova_studio16.glb). Coordonnées Three.js :
// x de gauche à droite, z du fond vers l'avant, en mètres. Même repère que le GLB exporté.
// Source : build_studio16.py (z Three = -y Blender). Si le blend change, mettre cette liste à jour.

export type Rect = [number, number, number, number]; // [x0, x1, z0, z1]

// Meubles et parois à éviter
export const OBSTACLES: Rect[] = [
  // rangée de salles de réunion : parois vitrées (les passages de porte restent libres)
  [-4.44, -4.36, 4.5, 5.925],
  [-4.44, -4.36, 0.5, 3.5],
  [-4.44, -4.36, -3.2, -0.5],
  [-4.44, -4.36, -5.925, -4.2],
  [-7.925, -4.4, -2.04, -1.96],
  [-7.925, -4.4, 1.96, 2.04],
  // salles de réunion : tables, fauteuils, plantes
  [-6.65, -5.55, -5.2, -2.8],     // table de réunion haute
  [-6.65, -5.55, -1.2, 1.2],      // table de réunion centrale
  [-6.325, -5.875, 3.775, 4.225], // table ronde
  [-7.425, -6.575, 3.575, 4.425], // fauteuil
  [-5.625, -4.775, 3.575, 4.425], // fauteuil
  [-7.6, -7.2, 5.2, 5.6],         // ficus
  [-7.69, -7.31, -5.69, -5.31],   // zamioculcas
  // salon
  [-1.75, 0.75, -4.475, -3.525],  // canapé
  [-0.9, -0.1, -3.0, -2.2],       // table basse
  [-2.425, -1.575, -2.825, -1.975], // fauteuil cognac
  [0.575, 1.425, -2.825, -1.975],   // fauteuil cognac
  [-2.225, -1.775, -3.525, -3.075], // table d'appoint
  [0.775, 1.225, -3.525, -3.075],   // table d'appoint
  [-0.9, -0.1, -1.85, -1.05],     // pouf
  [-2.99, -2.61, -4.59, -4.21],   // sansevieria
  // dînatoire
  [2.9, 4.3, -3.0, -2.2],         // table chêne 140
  [2.025, 2.375, -5.375, -5.025], // fontaine à eau
  // cuisine (mur du fond)
  [-2.25, 0.25, -5.92, -5.32],    // meuble de cuisine et plan de travail
  [0.4, 1.0, -5.925, -5.275],     // réfrigérateur
  [6.4, 7.2, -5.82, -5.38],       // meuble de rangement
  // réception
  [5.8, 6.6, 1.0, 3.0],           // banque d'accueil
  [7.6, 7.925, 0.4, 3.6],         // panneau NOVA
  [7.01, 7.39, -5.09, -4.71],     // monstera
  // postes de travail
  [-1.8, 1.4, 3.6, 4.8],          // bureau partagé 320 × 120
  [1.2, 3.6, 1.4, 2.6],           // bureau double 240 × 120
  [-2.6, -1.0, -0.1, 0.7],        // bureau individuel
  [4.0, 5.6, 0.8, 1.6],           // bureau individuel
  [-3.0, -2.8, 0.08, 0.52],       // tour d'ordinateur
  [2.99, 3.41, 4.93, 5.47],       // caisson à tiroirs
  [1.81, 2.19, 5.21, 5.59],       // kentia
  // salle de cours : six postes d'élèves
  [12.4, 14.0, -0.4, 0.4], [14.2, 15.8, -0.4, 0.4], [16.0, 17.6, -0.4, 0.4],
  [12.4, 14.0, -2.4, -1.6], [14.2, 15.8, -2.4, -1.6], [16.0, 17.6, -2.4, -1.6],
];

// Zones où les agents peuvent marcher (hors zones = murs)
export const ZONES_LIBRES: Rect[] = [
  [-7.8, 7.8, -5.8, 5.8],   // intérieur du bâtiment
  [7.0, 12.2, -2.9, -1.6],  // couloir de 4 m (chevauche les murs pour que la porte soit franchissable)
  [12.1, 18.9, -3.9, 1.9],  // salle de cours
];