import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';

export default function OpsSettingsScreen() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="construct" size={28} color={Colors.primary} />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.name || 'Operator'}</Text>
          <Text style={styles.profileRole}>Field Operator</Text>
          <Text style={styles.profileEmail}>{user?.email || 'operator@base-grid.co'}</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <SettingsRow icon="notifications-outline" label="Push Notifications" value="Enabled" />
        <SettingsRow icon="moon-outline" label="Dark Mode" value="Auto" />
        <SettingsRow icon="language-outline" label="Language" value="English" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Support</Text>
        <SettingsRow icon="help-circle-outline" label="Help Centre" />
        <SettingsRow icon="chatbox-outline" label="Contact Support" />
        <SettingsRow icon="document-outline" label="Documentation" />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <SettingsRow icon="information-circle-outline" label="Version" value="1.0.0 (Prototype)" />
        <SettingsRow icon="code-slash-outline" label="Build" value="2026.02.13" />
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={20} color={Colors.danger} />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.switchBtn}
        onPress={() => {
          logout();
          router.replace('/login');
        }}
      >
        <Ionicons name="swap-horizontal" size={18} color={Colors.accent} />
        <Text style={styles.switchText}>Switch to User View</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

function SettingsRow({ icon, label, value }: { icon: string; label: string; value?: string }) {
  return (
    <View style={styles.settingsRow}>
      <Ionicons name={icon as any} size={20} color={Colors.textSecondary} />
      <Text style={styles.settingsLabel}>{label}</Text>
      {value && <Text style={styles.settingsValue}>{value}</Text>}
      <Ionicons name="chevron-forward" size={16} color={Colors.textLight} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  profileInfo: { flex: 1 },
  profileName: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  profileRole: {
    fontSize: Fonts.sizes.sm,
    color: Colors.accent,
    fontWeight: '600',
    marginTop: 2,
  },
  profileEmail: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  section: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '700',
    color: Colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: Spacing.sm,
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  settingsLabel: {
    flex: 1,
    fontSize: Fonts.sizes.md,
    color: Colors.text,
    marginLeft: Spacing.sm + 2,
  },
  settingsValue: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textLight,
    marginRight: Spacing.sm,
  },
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(244, 67, 54, 0.2)',
    marginBottom: Spacing.sm + 4,
  },
  logoutText: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.danger,
    marginLeft: Spacing.sm,
  },
  switchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.3)',
  },
  switchText: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.accent,
    marginLeft: Spacing.sm,
  },
});
