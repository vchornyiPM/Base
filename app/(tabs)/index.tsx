import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import MapView, { Marker, Callout } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import UnitCard from '@/components/UnitCard';
import { mockUnits } from '@/mock/data';

const LONDON_REGION = {
  latitude: 51.52,
  longitude: -0.09,
  latitudeDelta: 0.08,
  longitudeDelta: 0.08,
};

export default function MapScreen() {
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const getMarkerColor = (status: string, available: number) => {
    if (status === 'offline') return Colors.statusOffline;
    if (status === 'fault') return Colors.statusFault;
    if (available === 0) return Colors.statusFault;
    if (available <= 2) return Colors.statusLimited;
    return Colors.accent;
  };

  return (
    <View style={styles.container}>
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[styles.toggleBtn, viewMode === 'map' && styles.toggleActive]}
          onPress={() => setViewMode('map')}
        >
          <Ionicons name="map" size={16} color={viewMode === 'map' ? Colors.primary : Colors.textSecondary} />
          <Text style={[styles.toggleText, viewMode === 'map' && styles.toggleTextActive]}>Map</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, viewMode === 'list' && styles.toggleActive]}
          onPress={() => setViewMode('list')}
        >
          <Ionicons name="list" size={16} color={viewMode === 'list' ? Colors.primary : Colors.textSecondary} />
          <Text style={[styles.toggleText, viewMode === 'list' && styles.toggleTextActive]}>List</Text>
        </TouchableOpacity>
      </View>

      {viewMode === 'map' ? (
        <MapView style={styles.map} initialRegion={LONDON_REGION}>
          {mockUnits.map((unit) => (
            <Marker
              key={unit.id}
              coordinate={{ latitude: unit.latitude, longitude: unit.longitude }}
              pinColor={getMarkerColor(unit.status, unit.availableChargers)}
              onCalloutPress={() => router.push(`/unit/${unit.id}`)}
            >
              <Callout tooltip={false}>
                <View style={styles.callout}>
                  <Text style={styles.calloutTitle}>{unit.name}</Text>
                  <Text style={styles.calloutSub}>
                    {unit.availableChargers}/{unit.totalChargers} chargers available
                  </Text>
                  <Text style={styles.calloutAction}>Tap for details</Text>
                </View>
              </Callout>
            </Marker>
          ))}
        </MapView>
      ) : (
        <FlatList
          data={mockUnits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <UnitCard unit={item} onPress={() => router.push(`/unit/${item.id}`)} />
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <View style={styles.statsBar}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{mockUnits.length}</Text>
          <Text style={styles.statLabel}>Units</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={[styles.statNumber, { color: Colors.accent }]}>
            {mockUnits.filter((u) => u.status === 'online').length}
          </Text>
          <Text style={styles.statLabel}>Online</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {mockUnits.reduce((sum, u) => sum + u.availableChargers, 0)}
          </Text>
          <Text style={styles.statLabel}>Chargers</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  toggleRow: {
    flexDirection: 'row',
    margin: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.md,
    padding: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  toggleBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm + 2,
    borderRadius: Radius.sm,
    gap: 6,
  },
  toggleActive: {
    backgroundColor: Colors.accent,
  },
  toggleText: {
    fontSize: Fonts.sizes.sm,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.primary,
  },
  map: { flex: 1 },
  callout: {
    width: 200,
    padding: Spacing.sm,
  },
  calloutTitle: {
    fontSize: Fonts.sizes.md,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  calloutSub: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  calloutAction: {
    fontSize: Fonts.sizes.xs,
    color: Colors.accent,
    fontWeight: '600',
  },
  list: {
    paddingTop: Spacing.xs,
    paddingBottom: 100,
  },
  statsBar: {
    flexDirection: 'row',
    backgroundColor: Colors.card,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: Fonts.sizes.xl,
    fontWeight: '800',
    color: Colors.text,
  },
  statLabel: {
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: 2,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
  },
});
