import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

interface StatusBadgeProps {
  status: 'online' | 'offline' | 'fault' | 'active' | 'completed' | 'limited';
  size?: 'sm' | 'md';
}

const statusConfig = {
  online: { bg: '#E8F5E9', color: Colors.statusOnline, label: 'Online' },
  offline: { bg: '#F5F5F5', color: Colors.statusOffline, label: 'Offline' },
  fault: { bg: '#FFEBEE', color: Colors.statusFault, label: 'Fault' },
  active: { bg: '#E8F5E9', color: Colors.accent, label: 'Active' },
  completed: { bg: '#F5F5F5', color: Colors.textSecondary, label: 'Completed' },
  limited: { bg: '#FFF3E0', color: Colors.statusLimited, label: 'Limited' },
};

export default function StatusBadge({ status, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <View style={[styles.badge, { backgroundColor: config.bg }, size === 'sm' && styles.badgeSm]}>
      <View style={[styles.dot, { backgroundColor: config.color }]} />
      <Text style={[styles.label, { color: config.color }, size === 'sm' && styles.labelSm]}>
        {config.label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs + 1,
    borderRadius: Radius.full,
    alignSelf: 'flex-start',
  },
  badgeSm: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: Spacing.xs + 2,
  },
  label: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
  },
  labelSm: {
    fontSize: Fonts.sizes.xs,
  },
});
