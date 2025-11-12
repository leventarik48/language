// Wada Sanzo-inspired Color Palettes
// Based on traditional Japanese color combinations from his dictionary

export const wadaSanzoThemes = {
  sakura: {
    name: 'Sakura (Cherry Blossom)',
    primary: '#E8B4BC',    // Pale pink
    secondary: '#8E7AA5',  // Lavender
    accent: '#D4A5A5',     // Dusty rose
    background: '#F5F1E8', // Warm white
    text: '#4A4A4A',       // Dark gray
    card: '#FFFFFF',
    border: '#E8D4CD'
  },
  sora: {
    name: 'Sora (Sky)',
    primary: '#89C3EB',    // Sky blue
    secondary: '#B8D4E8',  // Light blue
    accent: '#F4D4A8',     // Warm sand
    background: '#F8F9FA', // Off white
    text: '#3A3A3A',
    card: '#FFFFFF',
    border: '#D4E4F0'
  },
  mori: {
    name: 'Mori (Forest)',
    primary: '#7BA79D',    // Sage green
    secondary: '#C9B8A0',  // Beige
    accent: '#A38B7A',     // Taupe
    background: '#F2EDE4', // Cream
    text: '#3E4A3C',
    card: '#FFFFFF',
    border: '#D4C9B8'
  },
  yuyake: {
    name: 'Yuyake (Sunset)',
    primary: '#E8A598',    // Coral
    secondary: '#F4C4A8',  // Peach
    accent: '#8EA8B4',     // Dusty blue
    background: '#FFF8F0', // Warm white
    text: '#4A3E3E',
    card: '#FFFFFF',
    border: '#F0D4C8'
  },
  umi: {
    name: 'Umi (Ocean)',
    primary: '#6B9FBD',    // Ocean blue
    secondary: '#A8C9D8',  // Light ocean
    accent: '#D4A5A5',     // Coral pink
    background: '#F5F8FA', // Cool white
    text: '#2C3E50',
    card: '#FFFFFF',
    border: '#C4D8E8'
  }
};

export const levelColors = {
  A1: '#89C3EB', // Sky blue - beginner
  A2: '#7BA79D', // Sage - elementary
  B1: '#E8A598', // Coral - intermediate
  B2: '#8E7AA5'  // Lavender - upper intermediate
};

export const languageColors = {
  german: '#E8B4BC',    // Sakura pink
  english: '#89C3EB',   // Sky blue
  dutch: '#E8A598',     // Coral
  finnish: '#7BA79D'    // Sage green
};

export const getThemeByLanguage = (language) => {
  const themeMap = {
    german: 'sakura',
    english: 'sora',
    dutch: 'yuyake',
    finnish: 'mori'
  };
  return wadaSanzoThemes[themeMap[language]] || wadaSanzoThemes.sora;
};

export default wadaSanzoThemes;
