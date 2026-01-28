const tintColorLight = '#2f95dc';
const tintColorDark = '#06b6d4'; // Cyan-500

export default {
  light: {
    text: '#1A1A1A',
    background: '#F8F9FA',
    tint: tintColorLight,
    tabIconDefault: '#ccc',
    tabIconSelected: tintColorLight,
    secondary: '#ffffff',
    accent: '#8b5cf6',
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  },
  dark: {
    text: '#F8FAFC', // Slate-50
    background: '#020617', // Slate-950
    tint: tintColorDark,
    tabIconDefault: '#475569', // Slate-600
    tabIconSelected: tintColorDark,
    secondary: '#1e293b', // Slate-800 (Card Background)
    accent: '#8b5cf6', // Violet-500
    success: '#22c55e', // Green-500
    warning: '#f59e0b', // Amber-500
    danger: '#ef4444', // Red-500
  },
};
