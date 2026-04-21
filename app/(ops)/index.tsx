import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import StatusBadge from '@/components/StatusBadge';
import { mockUnits, mockAlerts } from '@/mock/data';

export default function OpsDashboardScreen() {
  const router = useRouter();

  const onlineCount = mockUnits.filter((u) => u.status === 'online').length;
  const totalChargers = mockUnits.reduce((sum, u) => sum + u.totalChargers, 0);
  const availableChargers = mockUnits.reduce((sum, u) => sum + u.availableChargers, 0);
  const activeAlerts = mockAlerts.filter((a) => !a.resolved).length;

  return (
    <View style={styles.container}>
      <View style={styles.statsRow}>
        <StatCard
          icon="cube"
          value={mockUnits.length.toString()}
          label="Total Units"
          color={Colors.text}
        />
        <StatCard
          icon="wifi"
          value={onlineCount.toString()}
          label="Online"
          color={Colors.success}
        />
        <StatCard
          icon="battery-charging"
          value={`${availableChargers}/${totalChargers}`}
          label="Available"
          color={Colors.accent}
        />
        <StatCard
          icon="warning"
          value={activeAlerts.toString()}
          label="Alerts"
          color={Colors.danger}
        />
      </View>

      <Text style={styles.sectionTitle}>All Units</Text>

      <FlatList
        data={mockUnits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.unitRow}
            onPress={() => router.push(`/ops-unit/${item.id}`)}
            activeOpacity={0.6}
          >
            <View style={[styles.statusDot, {
              backgroundColor: item.status === 'online' ? Colors.success :
                item.status === 'fault' ? Colors.danger : Colors.statusOffline,
            }]} />
            <View style={styles.unitInfo}>
              <Text style={styles.unitName}>{item.name}</Text>
              <Text style={styles.unitAddress}>{item.address}</Text>
            </View>
            <View style={styles.unitStats}>
              <View style={styles.miniStat}>
                <Ionicons name="battery-charging" size={14} color={
                  item.availableChargers === 0 ? Colors.danger :
                  item.availableChargers <= 2 ? Colors.warning : Colors.success
                } />
                <Text style={styles.miniStatText}>{item.availableChargers}/{item.totalChargers}</Text>
              </View>
              <StatusBadge status={item.status} size="sm" />
            </View>
            {item.maintenanceFlag && (
              <View style={styles.maintenanceDot}>
                <Ionicons name="construct" size={12} color={Colors.warning} />
              </View>
            )}
            <Ionicons name="chevron-forward" size={18} color={Colors.textLight} />
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function StatCard({ icon, value, label, color }: {
  icon: string; value: string; label: string; color: string;
}) {
  return (
    <View style={styles.statCard}>
      <Ionicons name={icon as any} size={18} color={color} />
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  statsRow: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: Spacing.sm + 2,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  statValue: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '800',
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: 9,
    color: Colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginLeft: Spacing.md,
    marginBottom: Spacing.sm,
  },
  list: {
    paddingBottom: Spacing.xxl,
  },
  unitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    borderRadius: Radius.md,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: Spacing.sm + 2,
  },
  unitInfo: {
    flex: 1,
  },
  unitName: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  unitAddress: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  unitStats: {
    alignItems: 'flex-end',
    marginRight: Spacing.sm,
  },
  miniStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  miniStatText: {
    fontSize: Fonts.sizes.xs,
    fontWeight: '600',
    color: Colors.text,
    marginLeft: 4,
  },
  maintenanceDot: {
    marginRight: Spacing.sm,
  },
});
