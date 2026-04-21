import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import Button from '@/components/Button';
import StatusBadge from '@/components/StatusBadge';
import { mockUnits, mockPaymentMethods } from '@/mock/data';

export default function UnitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const unit = mockUnits.find((u) => u.id === id);
  const [loading, setLoading] = useState(false);

  if (!unit) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>Unit not found</Text>
      </View>
    );
  }

  const handleStartSession = () => {
    if (mockPaymentMethods.length === 0) {
      Alert.alert(
        'Payment Required',
        'Please add a payment method before starting a session.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Add Card', onPress: () => router.push('/payment-methods') },
        ]
      );
      return;
    }

    Alert.alert(
      'Start Charging Session',
      `Rent a charger from ${unit.name}?\n\nRate: £2.00/hour\nPayment: Visa ****4242`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Start Session',
          onPress: () => {
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              router.push({
                pathname: '/session/active',
                params: { unitId: unit.id, unitName: unit.name, chargerId: `CHG-${unit.id.slice(-3)}A` },
              });
            }, 1200);
          },
        },
      ]
    );
  };

  const isAvailable = unit.status === 'online' && unit.availableChargers > 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <View style={styles.unitIcon}>
            <Ionicons name="flash" size={28} color={Colors.primary} />
          </View>
          <StatusBadge status={unit.status} />
        </View>
        <Text style={styles.unitName}>{unit.name}</Text>
        <View style={styles.addressRow}>
          <Ionicons name="location-outline" size={16} color={Colors.textSecondary} />
          <Text style={styles.address}>{unit.address}</Text>
        </View>
        <View style={styles.addressRow}>
          <Ionicons name="pulse-outline" size={16} color={Colors.textSecondary} />
          <Text style={styles.address}>Last heartbeat: {unit.lastHeartbeat}</Text>
        </View>
      </View>

      <View style={styles.slotsCard}>
        <Text style={styles.sectionTitle}>Charger Slots</Text>
        <View style={styles.slotsGrid}>
          {unit.batteryLevels.map((level, i) => {
            const isOccupied = level === 0;
            return (
              <View key={i} style={[styles.slot, isOccupied && styles.slotOccupied]}>
                <Ionicons
                  name={isOccupied ? 'close-circle' : 'battery-charging'}
                  size={24}
                  color={isOccupied ? Colors.textLight : Colors.accent}
                />
                <Text style={[styles.slotLabel, isOccupied && styles.slotLabelOccupied]}>
                  Slot {i + 1}
                </Text>
                <Text style={[styles.slotStatus, { color: isOccupied ? Colors.textLight : Colors.accent }]}>
                  {isOccupied ? 'In Use' : `${level}%`}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Pricing</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Hourly rate</Text>
          <Text style={styles.infoValue}>£2.00/hr</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Minimum charge</Text>
          <Text style={styles.infoValue}>£0.50</Text>
        </View>
        <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
          <Text style={styles.infoLabel}>Pre-auth hold</Text>
          <Text style={styles.infoValue}>£10.00</Text>
        </View>
      </View>

      {unit.maintenanceFlag && unit.maintenanceNote && (
        <View style={styles.maintenanceCard}>
          <View style={styles.maintenanceHeader}>
            <Ionicons name="warning" size={20} color={Colors.warning} />
            <Text style={styles.maintenanceTitle}>Maintenance Notice</Text>
          </View>
          <Text style={styles.maintenanceText}>{unit.maintenanceNote}</Text>
        </View>
      )}

      <View style={styles.buttonArea}>
        <Button
          title={loading ? 'Unlocking...' : 'Start Charging Session'}
          onPress={handleStartSession}
          size="lg"
          disabled={!isAvailable}
          loading={loading}
        />
        {!isAvailable && (
          <Text style={styles.unavailableText}>
            {unit.status !== 'online'
              ? 'This unit is currently unavailable'
              : 'No chargers available at this unit'}
          </Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  errorText: { fontSize: Fonts.sizes.lg, color: Colors.textSecondary },
  headerCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  unitIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: 'rgba(0, 230, 118, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  unitName: {
    fontSize: Fonts.sizes.xl,
    fontWeight: '800',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs + 2,
  },
  address: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
  },
  slotsCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
  },
  sectionTitle: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  slot: {
    width: '30%',
    backgroundColor: 'rgba(0, 230, 118, 0.08)',
    borderRadius: Radius.md,
    padding: Spacing.sm + 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(0, 230, 118, 0.2)',
  },
  slotOccupied: {
    backgroundColor: Colors.background,
    borderColor: Colors.border,
  },
  slotLabel: {
    fontSize: Fonts.sizes.xs,
    fontWeight: '600',
    color: Colors.text,
    marginTop: Spacing.xs,
  },
  slotLabelOccupied: {
    color: Colors.textLight,
  },
  slotStatus: {
    fontSize: Fonts.sizes.xs,
    fontWeight: '700',
    marginTop: 2,
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm + 2,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    fontSize: Fonts.sizes.md,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: Fonts.sizes.md,
    fontWeight: '700',
    color: Colors.text,
  },
  maintenanceCard: {
    backgroundColor: '#FFF8E1',
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 152, 0, 0.3)',
  },
  maintenanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  maintenanceTitle: {
    fontSize: Fonts.sizes.md,
    fontWeight: '700',
    color: Colors.warning,
    marginLeft: Spacing.sm,
  },
  maintenanceText: {
    fontSize: Fonts.sizes.sm,
    color: '#5D4037',
    lineHeight: 20,
  },
  buttonArea: {
    marginTop: Spacing.md,
  },
  unavailableText: {
    textAlign: 'center',
    fontSize: Fonts.sizes.sm,
    color: Colors.textLight,
    marginTop: Spacing.sm,
  },
});
