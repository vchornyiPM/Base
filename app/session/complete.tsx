import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import Button from '@/components/Button';

export default function SessionCompleteScreen() {
  const { unitName, chargerId, duration, cost } = useLocalSearchParams<{
    unitName: string;
    chargerId: string;
    duration: string;
    cost: string;
  }>();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.successSection}>
        <View style={styles.checkCircle}>
          <Ionicons name="checkmark" size={40} color={Colors.white} />
        </View>
        <Text style={styles.title}>Session Complete</Text>
        <Text style={styles.subtitle}>Please return the charger to any available slot</Text>
      </View>

      <View style={styles.receiptCard}>
        <Text style={styles.receiptTitle}>Session Receipt</Text>

        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Unit</Text>
          <Text style={styles.receiptValue}>{unitName}</Text>
        </View>
        <View style={styles.receiptDivider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Charger</Text>
          <Text style={styles.receiptValue}>{chargerId}</Text>
        </View>
        <View style={styles.receiptDivider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Duration</Text>
          <Text style={styles.receiptValue}>{duration} minutes</Text>
        </View>
        <View style={styles.receiptDivider} />
        <View style={styles.receiptRow}>
          <Text style={styles.receiptLabel}>Payment</Text>
          <Text style={styles.receiptValue}>Visa ****4242</Text>
        </View>

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total Charged</Text>
          <Text style={styles.totalValue}>£{cost}</Text>
        </View>
      </View>

      <View style={styles.reminderCard}>
        <Ionicons name="information-circle" size={20} color={Colors.accent} />
        <Text style={styles.reminderText}>
          Remember to return the charger to a BASE unit to avoid additional charges.
        </Text>
      </View>

      <View style={styles.buttons}>
        <Button
          title="Back to Map"
          onPress={() => router.replace('/(tabs)')}
          size="lg"
        />
        <View style={{ height: Spacing.sm + 4 }} />
        <Button
          title="View Session History"
          onPress={() => {
            router.replace('/(tabs)');
            setTimeout(() => router.push('/(tabs)/sessions'), 100);
          }}
          variant="secondary"
          size="lg"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
  },
  successSection: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  checkCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    shadowColor: Colors.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 6,
  },
  title: {
    fontSize: Fonts.sizes.xl,
    fontWeight: '800',
    color: Colors.text,
  },
  subtitle: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  receiptCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  receiptTitle: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  receiptRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
  },
  receiptLabel: {
    fontSize: Fonts.sizes.md,
    color: Colors.textSecondary,
  },
  receiptValue: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  receiptDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: Spacing.md,
    marginTop: Spacing.sm,
    borderTopWidth: 2,
    borderTopColor: Colors.accent,
  },
  totalLabel: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
  },
  totalValue: {
    fontSize: Fonts.sizes.xl,
    fontWeight: '800',
    color: Colors.accent,
  },
  reminderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 230, 118, 0.08)',
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.2)',
  },
  reminderText: {
    flex: 1,
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
    lineHeight: 20,
  },
  buttons: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: Spacing.xl,
  },
});
