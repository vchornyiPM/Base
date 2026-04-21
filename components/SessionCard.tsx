import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';
import { Session } from '@/mock/data';

interface SessionCardProps {
  session: Session;
  onPress?: () => void;
}

export default function SessionCard({ session, onPress }: SessionCardProps) {
  const date = new Date(session.startTime);
  const dateStr = date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const timeStr = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress}
    >
      <View style={styles.left}>
        <View style={[styles.icon, session.status === 'active' ? styles.iconActive : styles.iconDone]}>
          <Ionicons
            name={session.status === 'active' ? 'flash' : 'checkmark'}
            size={18}
            color={session.status === 'active' ? Colors.accent : Colors.textSecondary}
          />
        </View>
      </View>
      <View style={styles.content}>
        <Text style={styles.unitName}>{session.unitName}</Text>
        <Text style={styles.meta}>
          {dateStr} at {timeStr} · {session.chargerId}
        </Text>
      </View>
      <View style={styles.right}>
        {session.status === 'completed' ? (
          <>
            <Text style={styles.cost}>£{session.cost?.toFixed(2)}</Text>
            <Text style={styles.duration}>{session.duration} min</Text>
          </>
        ) : (
          <View style={styles.activeBadge}>
            <View style={styles.activeDot} />
            <Text style={styles.activeText}>Active</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  left: {
    marginRight: Spacing.sm + 4,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: '#E8F5E9',
  },
  iconDone: {
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  unitName: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
  },
  meta: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
  },
  right: {
    alignItems: 'flex-end',
  },
  cost: {
    fontSize: Fonts.sizes.md,
    fontWeight: '700',
    color: Colors.text,
  },
  duration: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  activeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.accent,
    marginRight: 6,
  },
  activeText: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.accent,
  },
});
