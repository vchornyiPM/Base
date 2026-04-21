import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import { mockAlerts, FaultAlert } from '@/mock/data';

const alertIcons: Record<string, string> = {
  offline: 'cloud-offline',
  charger_error: 'construct',
  battery_fault: 'battery-dead',
  low_battery: 'battery-half',
};

const alertColors: Record<string, string> = {
  offline: Colors.statusOffline,
  charger_error: Colors.danger,
  battery_fault: Colors.danger,
  low_battery: Colors.warning,
};

export default function AlertsScreen() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [filter, setFilter] = useState<'all' | 'active' | 'resolved'>('all');

  const filtered = alerts.filter((a) => {
    if (filter === 'active') return !a.resolved;
    if (filter === 'resolved') return a.resolved;
    return true;
  });

  const handleResolve = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id ? { ...a, resolved: true } : a))
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.filterRow}>
        {(['all', 'active', 'resolved'] as const).map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.filterBtn, filter === f && styles.filterActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.filterText, filter === f && styles.filterTextActive]}>
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === 'active' && ` (${alerts.filter((a) => !a.resolved).length})`}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AlertItem alert={item} onResolve={handleResolve} />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="checkmark-circle" size={48} color={Colors.accent} />
            <Text style={styles.emptyText}>No alerts</Text>
          </View>
        }
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

function AlertItem({ alert, onResolve }: { alert: FaultAlert; onResolve: (id: string) => void }) {
  const iconName = alertIcons[alert.type] || 'warning';
  const color = alertColors[alert.type] || Colors.danger;
  const time = new Date(alert.timestamp);
  const timeStr = time.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={[styles.alertCard, alert.resolved && styles.alertResolved]}>
      <View style={[styles.alertIcon, { backgroundColor: `${color}15` }]}>
        <Ionicons name={iconName as any} size={22} color={color} />
      </View>
      <View style={styles.alertContent}>
        <View style={styles.alertHeader}>
          <Text style={[styles.alertUnit, alert.resolved && styles.textMuted]}>{alert.unitName}</Text>
          <Text style={styles.alertTime}>{timeStr}</Text>
        </View>
        <Text style={[styles.alertMessage, alert.resolved && styles.textMuted]}>
          {alert.message}
        </Text>
        {!alert.resolved && (
          <TouchableOpacity style={styles.resolveBtn} onPress={() => onResolve(alert.id)}>
            <Ionicons name="checkmark-circle-outline" size={14} color={Colors.accent} />
            <Text style={styles.resolveBtnText}>Mark Resolved</Text>
          </TouchableOpacity>
        )}
        {alert.resolved && (
          <View style={styles.resolvedBadge}>
            <Ionicons name="checkmark" size={12} color={Colors.success} />
            <Text style={styles.resolvedText}>Resolved</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  filterRow: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  filterBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterActive: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  filterText: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  filterTextActive: {
    color: Colors.primary,
  },
  list: {
    paddingBottom: Spacing.xxl,
  },
  alertCard: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    borderRadius: Radius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.danger,
  },
  alertResolved: {
    borderLeftColor: Colors.success,
    opacity: 0.7,
  },
  alertIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm + 2,
  },
  alertContent: { flex: 1 },
  alertHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  alertUnit: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  alertTime: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
  },
  alertMessage: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  textMuted: {
    color: Colors.textLight,
  },
  resolveBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  resolveBtnText: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.accent,
    marginLeft: Spacing.xs,
  },
  resolvedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  resolvedText: {
    fontSize: Fonts.sizes.xs,
    color: Colors.success,
    fontWeight: '600',
    marginLeft: 4,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 80,
  },
  emptyText: {
    fontSize: Fonts.sizes.md,
    color: Colors.textLight,
    marginTop: Spacing.sm,
  },
});
