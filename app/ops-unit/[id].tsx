import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import StatusBadge from '@/components/StatusBadge';
import { mockUnits, mockAlerts } from '@/mock/data';

export default function OpsUnitDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const unit = mockUnits.find((u) => u.id === id);
  const unitAlerts = mockAlerts.filter((a) => a.unitId === id && !a.resolved);

  if (!unit) {
    return (
      <View style={styles.center}>
        <Text>Unit not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.headerCard}>
        <View style={styles.headerRow}>
          <Text style={styles.unitName}>{unit.name}</Text>
          <StatusBadge status={unit.status} />
        </View>
        <Text style={styles.address}>{unit.address}</Text>
        <Text style={styles.heartbeat}>Last heartbeat: {unit.lastHeartbeat}</Text>
        <Text style={styles.unitId}>ID: {unit.id}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Charger Slots & Battery Levels</Text>
        {unit.batteryLevels.map((level, i) => {
          const isOccupied = level === 0;
          const barColor = isOccupied
            ? Colors.textLight
            : level > 60
            ? Colors.success
            : level > 30
            ? Colors.warning
            : Colors.danger;

          return (
            <View key={i} style={styles.batteryRow}>
              <Text style={styles.slotNum}>Slot {i + 1}</Text>
              <View style={styles.barBg}>
                <View style={[styles.barFill, { width: `${level}%`, backgroundColor: barColor }]} />
              </View>
              <Text style={[styles.batteryPct, { color: barColor }]}>
                {isOccupied ? 'In Use' : `${level}%`}
              </Text>
              {isOccupied ? (
                <Ionicons name="close-circle" size={16} color={Colors.textLight} />
              ) : level < 30 ? (
                <Ionicons name="warning" size={16} color={Colors.warning} />
              ) : (
                <Ionicons name="checkmark-circle" size={16} color={Colors.success} />
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Unit Health</Text>
        <InfoRow label="Status" value={unit.status.toUpperCase()} color={
          unit.status === 'online' ? Colors.success : unit.status === 'fault' ? Colors.danger : Colors.textLight
        } />
        <InfoRow label="Total Slots" value={unit.totalChargers.toString()} />
        <InfoRow label="Available" value={unit.availableChargers.toString()} />
        <InfoRow label="In Use" value={(unit.totalChargers - unit.availableChargers).toString()} />
        <InfoRow label="Maintenance" value={unit.maintenanceFlag ? 'Flagged' : 'Clear'} color={
          unit.maintenanceFlag ? Colors.warning : Colors.success
        } />
      </View>

      {unitAlerts.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Active Alerts ({unitAlerts.length})</Text>
          {unitAlerts.map((alert) => (
            <View key={alert.id} style={styles.alertRow}>
              <Ionicons name="warning" size={16} color={Colors.danger} />
              <Text style={styles.alertText}>{alert.message}</Text>
            </View>
          ))}
        </View>
      )}

      {unit.maintenanceNote && (
        <View style={[styles.card, styles.maintenanceCard]}>
          <View style={styles.maintenanceHeader}>
            <Ionicons name="construct" size={18} color={Colors.warning} />
            <Text style={styles.maintenanceTitle}>Maintenance Notes</Text>
          </View>
          <Text style={styles.maintenanceText}>{unit.maintenanceNote}</Text>
        </View>
      )}
    </ScrollView>
  );
}

function InfoRow({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={[styles.infoValue, color ? { color } : {}]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.md, paddingBottom: Spacing.xxl },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  headerCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  unitName: {
    fontSize: Fonts.sizes.xl,
    fontWeight: '800',
    color: Colors.text,
    flex: 1,
    marginRight: Spacing.sm,
  },
  address: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  heartbeat: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
  },
  unitId: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 4,
    fontFamily: 'SpaceMono',
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm + 4,
  },
  sectionTitle: {
    fontSize: Fonts.sizes.md,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  batteryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm + 2,
  },
  slotNum: {
    width: 50,
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.text,
  },
  barBg: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.border,
    borderRadius: 4,
    marginHorizontal: Spacing.sm,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    borderRadius: 4,
  },
  batteryPct: {
    width: 45,
    fontSize: Fonts.sizes.xs,
    fontWeight: '700',
    textAlign: 'right',
    marginRight: Spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing.sm,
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
  alertRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  alertText: {
    flex: 1,
    fontSize: Fonts.sizes.sm,
    color: Colors.danger,
    marginLeft: Spacing.sm,
  },
  maintenanceCard: {
    backgroundColor: '#FFF8E1',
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
});
