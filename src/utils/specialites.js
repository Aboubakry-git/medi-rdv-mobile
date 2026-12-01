// On utilise MaterialCommunityIcons pour avoir des icônes médicales précises
export const ICONES_SPECIALITES = {
  'Cardiologie': { nom: 'heart-pulse', famille: 'MaterialCommunityIcons' },
  'Médecine Générale': { nom: 'stethoscope', famille: 'MaterialCommunityIcons' },
  'Pneumologie': { nom: 'lungs', famille: 'MaterialCommunityIcons' },
  'Dentisterie': { nom: 'tooth', famille: 'MaterialCommunityIcons' },
  'Pédiatrie': { nom: 'baby-face', famille: 'MaterialCommunityIcons' },
  'Gynécologie': { nom: 'human-pregnant', famille: 'MaterialCommunityIcons' },
  'Ophtalmologie': { nom: 'eye', famille: 'MaterialCommunityIcons' },
  'Dermatologie': { nom: 'face-woman', famille: 'MaterialCommunityIcons' },
  // Icône par défaut si la spécialité n'est pas trouvée
  'default': { nom: 'medical-bag', famille: 'MaterialCommunityIcons' },
};

// Fonction utilitaire pour récupérer la config d'une spécialité
export const getIconeSpecialite = (specialite) => {
  return ICONES_SPECIALITES[specialite] || ICONES_SPECIALITES['default'];
};
