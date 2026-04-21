import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, ViewStyle } from 'react-native';
import { Colors, Fonts, Radius, Spacing } from '@/constants/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  style?: ViewStyle;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  style,
}: ButtonProps) {
  const bgColor = {
    primary: Colors.accent,
    secondary: Colors.white,
    danger: Colors.danger,
    ghost: 'transparent',
  }[variant];

  const textColor = {
    primary: Colors.primary,
    secondary: Colors.primary,
    danger: Colors.white,
    ghost: Colors.accent,
  }[variant];

  const borderColor = variant === 'secondary' ? Colors.border : 'transparent';

  const paddingV = { sm: 10, md: 14, lg: 18 }[size];
  const fontSize = { sm: Fonts.sizes.sm, md: Fonts.sizes.md, lg: Fonts.sizes.lg }[size];

  return (
    <TouchableOpacity
      style={[
        styles.button,
        {
          backgroundColor: bgColor,
          borderColor,
          paddingVertical: paddingV,
          opacity: disabled ? 0.5 : 1,
        },
        variant === 'secondary' && styles.bordered,
        style,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
    >
      {loading ? (
        <ActivityIndicator color={textColor} size="small" />
      ) : (
        <Text style={[styles.text, { color: textColor, fontSize }]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.lg,
  },
  bordered: {
    borderWidth: 1.5,
  },
  text: {
    fontWeight: '700',
    letterSpacing: 0.3,
  },
});
