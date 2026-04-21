import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Alert, Animated } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import Button from '@/components/Button';

export default function ActiveSessionScreen() {
  const { unitName, chargerId } = useLocalSearchParams<{ unitId: string; unitName: string; chargerId: string }>();
  const router = useRouter();
  const [seconds, setSeconds] = useState(0);
  const [loading, setLoading] = useState(false);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const interval = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.15, duration: 1000, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1000, useNativeDriver: true }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, []);

  const formatTime = (s: number) => {
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentCost = ((seconds / 3600) * 2).toFixed(2);

  const handleEndSession = () => {
    Alert.alert(
      'End Session',
      `End your charging session?\n\nDuration: ${formatTime(seconds)}\nEstimated cost: £${currentCost}`,
      [
        { text: 'Keep Charging', style: 'cancel' },
        {
          text: 'End Session',
          style: 'destructive',
          onPress: () => {
            setLoading(true);
            setTimeout(() => {
              router.replace({
                pathname: '/session/complete',
                params: {
                  unitName: unitName || 'Unknown',
                  chargerId: chargerId || 'Unknown',
                  duration: Math.ceil(seconds / 60).toString(),
                  cost: currentCost,
                },
              });
            }, 1000);
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.statusSection}>
        <Animated.View style={[styles.pulseCircleOuter, { transform: [{ scale: pulseAnim }] }]}>
          <View style={styles.pulseCircle}>
            <Ionicons name="flash" size={40} color={Colors.primary} />
          </View>
        </Animated.View>
        <Text style={styles.statusText}>Charging in Progress</Text>
      </View>

      <View style={styles.timerSection}>
        <Text style={styles.timerLabel}>Session Duration</Text>
        <Text style={styles.timer}>{formatTime(seconds)}</Text>
        <Text style={styles.costText}>£{currentCost}</Text>
        <Text style={styles.costLabel}>Estimated cost</Text>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Ionicons name="location" size={18} color={Colors.textSecondary} />
          <Text style={styles.detailLabel}>Unit</Text>
          <Text style={styles.detailValue}>{unitName}</Text>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailRow}>
          <Ionicons name="battery-charging" size={18} color={Colors.textSecondary} />
          <Text style={styles.detailLabel}>Charger</Text>
          <Text style={styles.detailValue}>{chargerId}</Text>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailRow}>
          <Ionicons name="card" size={18} color={Colors.textSecondary} />
          <Text style={styles.detailLabel}>Payment</Text>
          <Text style={styles.detailValue}>Visa ****4242</Text>
        </View>
        <View style={styles.detailDivider} />
        <View style={styles.detailRow}>
          <Ionicons name="pricetag" size={18} color={Colors.textSecondary} />
          <Text style={styles.detailLabel}>Rate</Text>
          <Text style={styles.detailValue}>£2.00/hr</Text>
        </View>
      </View>

      <View style={styles.buttonArea}>
        <Button
          title="End Session & Return Charger"
          onPress={handleEndSession}
          variant="danger"
          size="lg"
          loading={loading}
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
  statusSection: {
    alignItems: 'center',
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
  },
  pulseCircleOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(0, 230, 118, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
  },
  pulseCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: Colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusText: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.accent,
  },
  timerSection: {
    alignItems: 'center',
    paddingVertical: Spacing.lg,
  },
  timerLabel: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textLight,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  timer: {
    fontSize: 52,
    fontWeight: '800',
    color: Colors.text,
    fontVariant: ['tabular-nums'],
  },
  costText: {
    fontSize: Fonts.sizes.xxl,
    fontWeight: '700',
    color: Colors.accent,
    marginTop: Spacing.sm,
  },
  costLabel: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  detailsCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  detailLabel: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm + 2,
    flex: 1,
  },
  detailValue: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.text,
  },
  detailDivider: {
    height: 1,
    backgroundColor: Colors.border,
  },
  buttonArea: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: Spacing.xl,
  },
});
