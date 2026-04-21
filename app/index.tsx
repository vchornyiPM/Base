import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Button from '@/components/Button';
import { Colors, Fonts, Spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { isAuthenticated, user } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated && user) {
      if (user.role === 'operator') {
        router.replace('/(ops)');
      } else {
        router.replace('/(tabs)');
      }
    }
  }, [isAuthenticated, user]);

  return (
    <LinearGradient colors={[Colors.primary, Colors.primaryLight]} style={styles.container}>
      <View style={styles.content}>
        <View style={styles.logoContainer}>
          <View style={styles.logoCircle}>
            <Ionicons name="flash" size={48} color={Colors.primary} />
          </View>
          <Text style={styles.logoText}>BASE</Text>
          <Text style={styles.tagline}>Portable Charging, Everywhere</Text>
        </View>

        <View style={styles.features}>
          <FeatureItem icon="location" text="Find charging stations nearby" />
          <FeatureItem icon="battery-charging" text="Rent a portable charger instantly" />
          <FeatureItem icon="card" text="Pay per session, no subscriptions" />
        </View>

        <View style={styles.buttons}>
          <Button
            title="Log In"
            onPress={() => router.push('/login')}
            variant="primary"
            size="lg"
          />
          <View style={{ height: Spacing.sm + 4 }} />
          <Button
            title="Create Account"
            onPress={() => router.push('/signup')}
            variant="ghost"
            size="lg"
          />
        </View>
      </View>
    </LinearGradient>
  );
}

function FeatureItem({ icon, text }: { icon: string; text: string }) {
  return (
    <View style={styles.featureRow}>
      <Ionicons name={icon as any} size={20} color={Colors.accent} />
      <Text style={styles.featureText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: Spacing.xxl + 16,
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 8,
  },
  logoText: {
    fontSize: Fonts.sizes.hero,
    fontWeight: '800',
    color: Colors.white,
    letterSpacing: 6,
  },
  tagline: {
    fontSize: Fonts.sizes.md,
    color: Colors.textLight,
    marginTop: Spacing.xs,
    letterSpacing: 0.5,
  },
  features: {
    marginBottom: Spacing.xxl,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  featureText: {
    fontSize: Fonts.sizes.md,
    color: 'rgba(255,255,255,0.85)',
    marginLeft: Spacing.sm + 4,
  },
  buttons: {
    paddingBottom: Spacing.xxl,
  },
});
