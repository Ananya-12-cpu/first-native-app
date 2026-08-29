import { router } from 'expo-router';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { PrimaryButton } from '@/components/primary-button';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';

export default function AccountScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { user, logout } = useAuth();

  const topInset = Platform.select({ web: Spacing.six }) ?? safeAreaInsets.top;
  const bottomInset = safeAreaInsets.bottom + BottomTabInset + Spacing.three;

  return (
    <ThemedView style={[styles.screen, { paddingTop: topInset, paddingBottom: bottomInset }]}>
      <View style={styles.content}>
        <ThemedText type="title" style={styles.title}>
          Account
        </ThemedText>

        {user ? (
          <ThemedView type="backgroundElement" style={styles.card}>
            <View style={styles.avatar}>
              <ThemedText type="subtitle">{user.name.charAt(0).toUpperCase()}</ThemedText>
            </View>
            <ThemedText type="smallBold">{user.name}</ThemedText>
            <ThemedText themeColor="textSecondary">{user.email}</ThemedText>
            <PrimaryButton label="Log out" variant="outline" onPress={logout} style={styles.fullWidth} />
          </ThemedView>
        ) : (
          <ThemedView type="backgroundElement" style={styles.card}>
            <ThemedText type="smallBold">You&apos;re not signed in</ThemedText>
            <ThemedText themeColor="textSecondary">
              Log in or create an account to place orders and track them here.
            </ThemedText>
            <View style={styles.buttonGroup}>
              <PrimaryButton label="Log in" onPress={() => router.push('/login')} />
              <PrimaryButton
                label="Sign up"
                variant="outline"
                onPress={() => router.push('/signup')}
              />
            </View>
          </ThemedView>
        )}
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
  },
  content: {
    width: '100%',
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.three,
    gap: Spacing.four,
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
  },
  card: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.two,
    alignItems: 'flex-start',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3c87f7',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  buttonGroup: {
    gap: Spacing.two,
    width: '100%',
    marginTop: Spacing.two,
  },
  fullWidth: {
    width: '100%',
    marginTop: Spacing.two,
  },
});
