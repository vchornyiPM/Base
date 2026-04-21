import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import StatusBadge from './StatusBadge';
import { Unit } from '@/mock/data';

interface UnitCardProps {
  unit: Unit;
  onPress: () => void;
}

export default function UnitCard({ unit, onPress }: UnitCardProps) {
  const availabilityColor =
    unit.availableChargers === 0
      ? Colors.danger
      : unit.availableChargers <= 2
      ? Colors.warning
      : Colors.success;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Ionicons name="flash" size={18} color={Colors.accent} />
          <Text style={styles.name} numberOfLines={1}>{unit.name}</Text>
        </View>
        <StatusBadge
          status={unit.status === 'online' && unit.availableChargers <= 1 ? 'limited' : unit.status}
          size="sm"
        />
      </View>
      <Text style={styles.address} numberOfLines={1}>{unit.address}</Text>
      <View style={styles.footer}>
        <View style={styles.stat}>
          <Ionicons name="battery-charging" size={16} color={availabilityColor} />
          <Text style={[styles.statText, { color: availabilityColor }]}>
            {unit.availableChargers}/{unit.totalChargers} available
          </Text>
        </View>
        <View style={styles.stat}>
          <Ionicons name="time-outline" size={14} color={Colors.textLight} />
          <Text style={styles.heartbeat}>{unit.lastHeartbeat}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm + 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: Spacing.sm,
  },
  name: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginLeft: Spacing.sm,
    flex: 1,
  },
  address: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.lg + 2,
    marginBottom: Spacing.sm + 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginLeft: Spacing.lg + 2,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    marginLeft: Spacing.xs,
  },
  heartbeat: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginLeft: Spacing.xs,
  },
});
