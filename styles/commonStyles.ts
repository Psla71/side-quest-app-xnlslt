
import { StyleSheet, Platform } from 'react-native';

export const colors = {
  primary: '#6366f1',      // Indigo - calming and inspiring
  secondary: '#8b5cf6',    // Purple - creative energy
  accent: '#a78bfa',       // Light purple
  background: '#fafafa',   // Light grey background
  backgroundDark: '#0f172a', // Dark mode background
  card: '#ffffff',         // White cards
  cardDark: '#1e293b',     // Dark mode cards
  text: '#1e293b',         // Dark slate text
  textDark: '#f1f5f9',     // Light text for dark mode
  textSecondary: '#64748b', // Grey text
  textSecondaryDark: '#94a3b8', // Light grey for dark mode
  success: '#10b981',      // Green for completed
  border: '#e2e8f0',       // Light border
  borderDark: '#334155',   // Dark mode border
  highlight: '#fef3c7',    // Warm yellow highlight
};

export const buttonStyles = StyleSheet.create({
  instructionsButton: {
    backgroundColor: colors.primary,
    alignSelf: 'center',
    width: '100%',
  },
  backButton: {
    backgroundColor: colors.secondary,
    alignSelf: 'center',
    width: '100%',
  },
});

export const commonStyles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 800,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    textAlign: 'center',
    color: colors.text,
    marginBottom: 10
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 24,
    textAlign: 'center',
  },
  section: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  card: {
    backgroundColor: colors.card,
    borderColor: colors.border,
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    marginVertical: 8,
    width: '100%',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 3,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  icon: {
    width: 60,
    height: 60,
    tintColor: "white",
  },
});
