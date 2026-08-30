import { Link, router, type Href } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { PrimaryButton } from '@/components/primary-button';
import { TextField } from '@/components/text-field';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';

const FORM_MAX_WIDTH = 400;

const FEATURES = [
  'Fast, secure checkout',
  'Live order tracking',
  'Cart saved across devices',
];

export default function LoginScreen() {
  const { login } = useAuth();
  const theme = useTheme();
  const { isMobile } = useResponsive();
  const [email, setEmail] = useState('demo@example.com');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit() {
    setError(undefined);
    setSubmitting(true);
    try {
      await login(email, password);
      if (router.canGoBack()) {
        router.back();
      } else {
        // '/' is the reliable way to land on Home; the generated route types don't
        // recognize it here, see the note in app-tabs.web.tsx.
        router.replace('/' as Href);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  }

  const form = (
    <View style={styles.form}>
      <TextField
        label="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        placeholder="you@example.com"
      />
      <TextField
        label="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        placeholder="••••••••"
        error={error}
      />
      <PrimaryButton
        variant="filled"
        label="Log in"
        onPress={handleSubmit}
        loading={submitting}
        style={isMobile ? styles.submitButtonMobile : styles.submitButton}
      />
      <ThemedText type="small" themeColor="textSecondary" style={styles.hint}>
        Demo account: demo@example.com / password123
      </ThemedText>
    </View>
  );

  const footer = (
    <View style={styles.footer}>
      <ThemedText themeColor="textSecondary">Don&apos;t have an account?</ThemedText>
      <Link href="/signup" replace>
        <ThemedText type="linkPrimary">Sign up</ThemedText>
      </Link>
    </View>
  );

  if (!isMobile) {
    return (
      <ThemedView style={styles.screen}>
        <View style={styles.wideRow}>
          <View style={[styles.heroPanel, { backgroundColor: theme.tint }]}>
            <View style={[styles.heroAccent, { backgroundColor: theme.tintText }]} />
            <View style={styles.heroContent}>
              <ThemedText type="title" style={[styles.heroTitle, { color: theme.tintText }]}>
                Welcome back.
              </ThemedText>
              <ThemedText style={[styles.heroSubtitle, { color: theme.tintText }]}>
                Log in to pick up right where you left off — track orders, revisit your
                cart, and check out faster.
              </ThemedText>
              <View style={styles.heroFeatures}>
                {FEATURES.map((feature) => (
                  <View key={feature} style={styles.heroFeatureRow}>
                    <View style={[styles.heroBullet, { backgroundColor: theme.tintText }]} />
                    <ThemedText style={{ color: theme.tintText }}>{feature}</ThemedText>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <ScrollView
            style={styles.formPanel}
            contentContainerStyle={styles.formPanelContent}
            keyboardShouldPersistTaps="handled">
            <View style={styles.header}>
              <ThemedText type="title" style={styles.title}>
                Sign in
              </ThemedText>
              <ThemedText themeColor="textSecondary">
                Enter your details to continue.
              </ThemedText>
            </View>
            {form}
            {footer}
          </ScrollView>
        </View>
      </ThemedView>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ThemedView style={styles.screen}>
        <ScrollView contentContainerStyle={styles.mobileScroll} keyboardShouldPersistTaps="handled">
          <View style={[styles.hero, { backgroundColor: theme.tint }]}>
            <View style={[styles.heroAccentMobile, { backgroundColor: theme.tintText }]} />
            <ThemedText type="title" style={[styles.heroTitleMobile, { color: theme.tintText }]}>
              Welcome back
            </ThemedText>
            <ThemedText style={{ color: theme.tintText }}>
              Log in to check out and track your orders.
            </ThemedText>
          </View>

          <ThemedView type="backgroundElement" style={styles.card}>
            {form}
          </ThemedView>

          {footer}
        </ScrollView>
      </ThemedView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  // Wide (tablet/desktop) split layout.
  wideRow: {
    flex: 1,
    flexDirection: 'row',
  },
  heroPanel: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.six,
    overflow: 'hidden',
  },
  heroAccent: {
    position: 'absolute',
    top: -140,
    right: -140,
    width: 420,
    height: 420,
    borderRadius: 210,
    opacity: 0.1,
    transform: [{ rotate: '20deg' }],
  },
  heroContent: {
    gap: Spacing.four,
    maxWidth: 420,
  },
  heroTitle: {
    fontSize: 44,
    lineHeight: 50,
  },
  heroSubtitle: {
    fontSize: 16,
    lineHeight: 24,
    opacity: 0.85,
  },
  heroFeatures: {
    gap: Spacing.three,
    marginTop: Spacing.two,
  },
  heroFeatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  heroBullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  formPanel: {
    flex: 1,
  },
  formPanelContent: {
    flexGrow: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    width: '100%',
    maxWidth: FORM_MAX_WIDTH,
    padding: Spacing.six,
    gap: Spacing.five,
  },

  // Mobile hero + floating card layout.
  mobileScroll: {
    flexGrow: 1,
  },
  hero: {
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: Spacing.six + Spacing.four,
    gap: Spacing.two,
    borderBottomLeftRadius: Spacing.six,
    borderBottomRightRadius: Spacing.six,
    overflow: 'hidden',
  },
  heroAccentMobile: {
    position: 'absolute',
    top: -90,
    right: -90,
    width: 260,
    height: 260,
    borderRadius: 130,
    opacity: 0.1,
  },
  heroTitleMobile: {
    fontSize: 32,
    lineHeight: 38,
  },
  card: {
    marginTop: -Spacing.five,
    marginHorizontal: Spacing.four,
    padding: Spacing.four,
    borderRadius: Spacing.four,
    boxShadow: '0px 12px 28px rgba(0, 0, 0, 0.14)',
  },

  header: {
    gap: Spacing.one,
  },
  title: {
    fontSize: 30,
    lineHeight: 36,
  },
  form: {
    gap: Spacing.three,
  },
  submitButton: {
    borderRadius: 999,
    marginTop: Spacing.one,
  },
  submitButtonMobile: {
    marginTop: Spacing.two,
    paddingVertical: Spacing.four,
    borderRadius: 999,
    borderWidth: 2,
    boxShadow: '0px 14px 28px -8px rgba(60, 135, 247, 0.5)',
    elevation: 6,
  },
  hint: {
    textAlign: 'center',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.one,
    marginTop: Spacing.four,
  },
});
