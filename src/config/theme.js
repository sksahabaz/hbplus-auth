// One place for colors, spacing and shapes, so every screen looks consistent.
export const colors = {
  background: '#F6F7F9',
  surface: '#FFFFFF',
  border: '#E6E8EC',
  text: '#0F172A',
  muted: '#64748B',
  subtle: '#94A3B8',
  primary: '#0F172A',
  onPrimary: '#FFFFFF',
  accent: '#2563EB',
  accentSoft: '#EFF4FF',
  neutralSoft: '#F1F5F9',
  danger: '#DC2626',
  dangerSoft: '#FEF2F2',
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export const radius = { sm: 8, md: 12, lg: 20, pill: 999 };

export const font = { small: 12, body: 14, regular: 16, title: 24, display: 28 };

export const shadow = {
  boxShadow: '0px 1px 2px rgba(15, 23, 42, 0.04), 0px 12px 32px rgba(15, 23, 42, 0.06)',
};

// Shared building blocks used by several screens.
export const layout = {
  screen: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  card: {
    width: '100%',
    maxWidth: 420,
    padding: spacing.xxl,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    ...shadow,
  },
  primaryButton: {
    width: '100%',
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButton: {
    width: '100%',
    height: 48,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.7 },
};
