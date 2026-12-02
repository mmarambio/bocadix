import { Link, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
} from 'react-native';

import { Dix } from '@/components/Dix';
import { colors, fonts } from '@/theme';

export function useIsWide() {
  const { width } = useWindowDimensions();
  return width >= 860;
}

export function Container({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.container, style]}>{children}</View>;
}

type SectionProps = {
  children: ReactNode;
  bg?: string;
  bordered?: boolean;
  onLayout?: (e: LayoutChangeEvent) => void;
  style?: StyleProp<ViewStyle>;
};

export function Section({ children, bg = colors.crema, bordered, onLayout, style }: SectionProps) {
  const wide = useIsWide();
  return (
    <View
      onLayout={onLayout}
      style={[{ backgroundColor: bg }, bordered && styles.bordered]}
    >
      <Container style={[{ paddingVertical: wide ? 88 : 56, gap: 32 }, style]}>{children}</Container>
    </View>
  );
}

export function H1({ children, color = colors.negro }: { children: ReactNode; color?: string }) {
  const wide = useIsWide();
  return (
    <Text accessibilityRole="header" style={[styles.h1, { color, fontSize: wide ? 92 : 60, lineHeight: wide ? 88 : 58 }]}>
      {children}
    </Text>
  );
}

export function H2({ children, color = colors.negro }: { children: ReactNode; color?: string }) {
  const wide = useIsWide();
  return (
    <Text accessibilityRole="header" style={[styles.h2, { color, fontSize: wide ? 64 : 46, lineHeight: wide ? 66 : 48 }]}>
      {children}
    </Text>
  );
}

export function P({ children, style }: { children: ReactNode; style?: StyleProp<TextStyle> }) {
  return <Text style={[styles.p, style]}>{children}</Text>;
}

export function Eyebrow({ children, color = colors.negro, bg }: { children: ReactNode; color?: string; bg?: string }) {
  return (
    <View style={[styles.eyebrow, bg ? { backgroundColor: bg } : null]}>
      <Text style={[styles.eyebrowText, { color }]}>{children}</Text>
    </View>
  );
}

type BtnVariant = 'dark' | 'yellow' | 'light' | 'outlineLight';

const btnColors: Record<BtnVariant, { bg: string; fg: string; border: string }> = {
  dark: { bg: colors.negro, fg: colors.blanco, border: colors.negro },
  yellow: { bg: colors.amarillo, fg: colors.negro, border: colors.negro },
  light: { bg: colors.blanco, fg: colors.negro, border: colors.negro },
  outlineLight: { bg: 'transparent', fg: colors.crema, border: colors.crema },
};

type BtnProps = {
  label: string;
  variant?: BtnVariant;
  href?: Href;
  onPress?: () => void;
  fg?: string;
};

export function Btn({ label, variant = 'dark', href, onPress, fg }: BtnProps) {
  const c = btnColors[variant];
  const content = (
    <Pressable
      onPress={onPress}
      accessibilityRole={href ? 'link' : 'button'}
      style={StyleSheet.flatten([styles.btn, { backgroundColor: c.bg, borderColor: c.border }])}
    >
      <Text style={StyleSheet.flatten([styles.btnText, { color: fg ?? c.fg }])}>{label}</Text>
    </Pressable>
  );
  if (href) {
    return (
      <Link href={href} asChild>
        {content}
      </Link>
    );
  }
  return content;
}

export function Row({ children, gap = 24, style }: { children: ReactNode; gap?: number; style?: StyleProp<ViewStyle> }) {
  return <View style={[{ flexDirection: 'row', flexWrap: 'wrap', gap }, style]}>{children}</View>;
}

export function Card({
  children,
  bg = colors.blanco,
  basis = 280,
  style,
}: {
  children: ReactNode;
  bg?: string;
  basis?: number;
  style?: StyleProp<ViewStyle>;
}) {
  return <View style={[styles.card, { backgroundColor: bg, flexBasis: basis }, style]}>{children}</View>;
}

export function NumberBadge({ n }: { n: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{n}</Text>
    </View>
  );
}

export type NavItem = { label: string; onPress?: () => void; href?: Href };

export function Header({ items, cta }: { items: NavItem[]; cta: NavItem & { variant?: BtnVariant } }) {
  return (
    <View style={styles.header}>
      <Container style={styles.headerInner}>
        <Link href="/" asChild>
          <Pressable accessibilityRole="link" accessibilityLabel="Bocadix, ir al inicio" style={styles.logo}>
            <Dix size={52} />
            <Text style={styles.logoText}>Bocadix</Text>
          </Pressable>
        </Link>
        <View style={styles.nav}>
          {items.map((it) =>
            it.href ? (
              <Link key={it.label} href={it.href} asChild>
                <Pressable accessibilityRole="link" style={styles.navItem}>
                  <Text style={styles.navText}>{it.label}</Text>
                </Pressable>
              </Link>
            ) : (
              <Pressable key={it.label} accessibilityRole="link" onPress={it.onPress} style={styles.navItem}>
                <Text style={styles.navText}>{it.label}</Text>
              </Pressable>
            ),
          )}
          <Btn
            label={cta.label}
            href={cta.href}
            onPress={cta.onPress}
            variant={cta.variant ?? 'dark'}
            fg={cta.variant ? undefined : colors.amarillo}
          />
        </View>
      </Container>
    </View>
  );
}

export function Logo({ size = 48, color = colors.negro }: { size?: number; color?: string }) {
  return (
    <View style={styles.logo}>
      <Dix size={size} />
      <Text style={[styles.logoText, { color, fontSize: size * 0.75 }]}>Bocadix</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '100%', maxWidth: 1200, alignSelf: 'center', paddingHorizontal: 24 },
  bordered: { borderTopWidth: 3, borderBottomWidth: 3, borderColor: colors.negro },
  h1: { fontFamily: fonts.brush },
  h2: { fontFamily: fonts.brush },
  p: { fontFamily: fonts.body, fontSize: 17, lineHeight: 26, color: colors.negro },
  eyebrow: {
    alignSelf: 'flex-start',
    backgroundColor: colors.blanco,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  eyebrowText: { fontFamily: fonts.black, fontSize: 12, letterSpacing: 2 },
  btn: {
    minHeight: 48,
    borderWidth: 2,
    borderRadius: 999,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnText: { fontFamily: fonts.black, fontSize: 15 },
  card: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 240,
    borderWidth: 2,
    borderColor: colors.negro,
    borderRadius: 28,
    padding: 28,
    gap: 12,
  },
  badge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.amarillo,
    borderWidth: 2,
    borderColor: colors.negro,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: { fontFamily: fonts.brush, fontSize: 34, color: colors.negro },
  header: { backgroundColor: colors.blanco, borderBottomWidth: 3, borderColor: colors.negro },
  headerInner: {
    paddingVertical: 12,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  logo: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  logoText: { fontFamily: fonts.brush, fontSize: 40, color: colors.negro },
  nav: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 6, flexShrink: 1 },
  navItem: { minHeight: 44, paddingHorizontal: 10, justifyContent: 'center' },
  navText: { fontFamily: fonts.bold, fontSize: 15, color: colors.negro },
});
