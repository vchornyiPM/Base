import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Fonts, Spacing, Radius } from '@/constants/theme';
import Button from '@/components/Button';
import { mockPaymentMethods, PaymentMethod } from '@/mock/data';

export default function PaymentMethodsScreen() {
  const [methods, setMethods] = useState(mockPaymentMethods);

  const handleAddCard = () => {
    Alert.alert(
      'Add Payment Method',
      'In the production app, this would open the Stripe payment sheet.\n\nFor this prototype, a mock card has been added.',
      [
        {
          text: 'OK',
          onPress: () => {
            const newCard: PaymentMethod = {
              id: `pm-${Date.now()}`,
              type: 'visa',
              last4: '1234',
              expiry: '03/29',
              isDefault: false,
            };
            setMethods((prev) => [...prev, newCard]);
          },
        },
      ]
    );
  };

  const handleSetDefault = (id: string) => {
    setMethods((prev) =>
      prev.map((m) => ({ ...m, isDefault: m.id === id }))
    );
  };

  const handleRemove = (id: string) => {
    Alert.alert('Remove Card', 'Are you sure you want to remove this card?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Remove',
        style: 'destructive',
        onPress: () => setMethods((prev) => prev.filter((m) => m.id !== id)),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      {methods.map((method) => (
        <TouchableOpacity
          key={method.id}
          style={[styles.cardItem, method.isDefault && styles.cardDefault]}
          onPress={() => handleSetDefault(method.id)}
          onLongPress={() => handleRemove(method.id)}
        >
          <View style={styles.cardIcon}>
            <Ionicons
              name={method.type === 'visa' ? 'card' : 'card-outline'}
              size={24}
              color={method.isDefault ? Colors.accent : Colors.textSecondary}
            />
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.cardType}>
              {method.type === 'visa' ? 'Visa' : 'Mastercard'} ****{method.last4}
            </Text>
            <Text style={styles.cardExpiry}>Expires {method.expiry}</Text>
          </View>
          {method.isDefault && (
            <View style={styles.defaultBadge}>
              <Text style={styles.defaultText}>Default</Text>
            </View>
          )}
        </TouchableOpacity>
      ))}

      {methods.length === 0 && (
        <View style={styles.empty}>
          <Ionicons name="card-outline" size={48} color={Colors.textLight} />
          <Text style={styles.emptyTitle}>No payment methods</Text>
          <Text style={styles.emptyText}>Add a card to start charging sessions</Text>
        </View>
      )}

      <View style={styles.buttonArea}>
        <Button title="Add Payment Method" onPress={handleAddCard} size="lg" />
      </View>

      <Text style={styles.hint}>Tap a card to set as default. Long press to remove.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: Spacing.md,
  },
  cardItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.md + 2,
    marginBottom: Spacing.sm + 2,
    borderWidth: 1.5,
    borderColor: Colors.border,
  },
  cardDefault: {
    borderColor: Colors.accent,
    backgroundColor: 'rgba(0, 230, 118, 0.04)',
  },
  cardIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  cardInfo: { flex: 1 },
  cardType: {
    fontSize: Fonts.sizes.md,
    fontWeight: '600',
    color: Colors.text,
  },
  cardExpiry: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textLight,
    marginTop: 2,
  },
  defaultBadge: {
    backgroundColor: Colors.accent,
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
  },
  defaultText: {
    fontSize: Fonts.sizes.xs,
    fontWeight: '700',
    color: Colors.primary,
  },
  empty: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyTitle: {
    fontSize: Fonts.sizes.lg,
    fontWeight: '700',
    color: Colors.text,
    marginTop: Spacing.md,
  },
  emptyText: {
    fontSize: Fonts.sizes.sm,
    color: Colors.textLight,
    marginTop: Spacing.xs,
  },
  buttonArea: {
    marginTop: Spacing.xl,
  },
  hint: {
    textAlign: 'center',
    fontSize: Fonts.sizes.xs,
    color: Colors.textLight,
    marginTop: Spacing.md,
  },
});
