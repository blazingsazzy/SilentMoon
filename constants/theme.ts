export const colors = {
  primary: '#8E97FD',
  background: '#FFFFFF',
  landingBackground: '#FFF8F0',
  welcomeBackground: 'transparent',
  textDark: '#3F414E',
  textMuted: '#A0A3B1',
  error: '#FF6B6B',
  white: '#FFFFFF',
  divider: '#E0E0E0',
  inputBackground: '#F5F5F9',
  checkboxChecked: '#8E97FD',
  taglineUnderline: '#FFCF86',
};

export const darkColors = {
  background: '#1C1C2E',
  card: '#252640',
  cardAlt: '#2E2E4D',
  text: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.6)',
  accent: '#8E97FD',
  divider: 'rgba(255,255,255,0.1)',
};

export const fonts = {
  black: 'HelveticaNeue-Black',
  bold: 'HelveticaNeue-Bold',
  light: 'HelveticaNeue-Light',
  medium: 'HelveticaNeue-Medium',
  thin: 'HelveticaNeue-Thin',
};

export const typography = {
  heading: {
    fontSize: 28,
    fontFamily: 'HelveticaNeue-Bold',
    color: '#3F414E',
  },
  headingLarge: {
    fontSize: 32,
    fontFamily: 'HelveticaNeue-Bold',
    color: '#FFFFFF',
    lineHeight: 44,
  },
  subtext: {
    fontSize: 14,
    fontFamily: 'HelveticaNeue-Light',
    color: '#A0A3B1',
    lineHeight: 22,
  },
  subtextWhite: {
    fontSize: 14,
    fontFamily: 'HelveticaNeue-Light',
    color: '#EAEAEA',
    lineHeight: 22,
  },
  label: {
    fontSize: 12,
    fontFamily: 'HelveticaNeue-Medium',
    letterSpacing: 1,
    color: '#A0A3B1',
  },
  labelPrimary: {
    fontSize: 12,
    fontFamily: 'HelveticaNeue-Bold',
    letterSpacing: 1,
    color: '#8E97FD',
  },
  link: {
    fontSize: 14,
    fontFamily: 'HelveticaNeue-Medium',
    color: '#8E97FD',
  },
  errorText: {
    fontSize: 12,
    fontFamily: 'HelveticaNeue-Light',
    color: '#FF6B6B',
    marginTop: 2,
    marginLeft: 4,
    marginBottom: 8,
  },
};

export const spacing = {
  screenPadding: 20,
  sectionGap: 32,
  buttonBottom: 36,
};

export const layout = {
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  centered: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
  },
  dividerContainer: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    marginVertical: 20,
    gap: 8,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E0E0E0',
  },
  backButton: {
    marginTop: 16,
    marginBottom: 24,
    width: 40,
  },
  backArrow: {
    fontSize: 24,
    color: '#3F414E',
  },
  footerRow: {
    flexDirection: 'row' as const,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
    paddingBottom: 40,
  },
};