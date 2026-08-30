import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type QuantityStepperProps = {
  quantity: number;
  onDecrease: () => void;
  onIncrease: () => void;
};

export function QuantityStepper({ quantity, onDecrease, onIncrease }: QuantityStepperProps) {
  const theme = useTheme();

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onDecrease}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView
          type="backgroundElement"
          style={[styles.stepButton, { borderColor: theme.success }]}>
          <ThemedText type="smallBold">−</ThemedText>
        </ThemedView>
      </Pressable>
      <ThemedText type="smallBold" style={styles.quantityText}>
        {quantity}
      </ThemedText>
      <Pressable
        onPress={onIncrease}
        hitSlop={8}
        style={({ pressed }) => pressed && styles.pressed}>
        <ThemedView
          type="backgroundElement"
          style={[styles.stepButton, { borderColor: theme.success }]}>
          <ThemedText type="smallBold">+</ThemedText>
        </ThemedView>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.three,
  },
  stepButton: {
    width: 32,
    height: 32,
    borderRadius: Spacing.two,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityText: {
    minWidth: 20,
    textAlign: 'center',
  },
  pressed: {
    opacity: 0.6,
  },
});
