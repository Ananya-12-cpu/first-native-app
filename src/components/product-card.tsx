import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';
import type { Product } from '@/types/shop';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  width: number;
};

export function ProductCard({ product, onAddToCart, width }: ProductCardProps) {
  const theme = useTheme();

  return (
    <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
      <Pressable style={({ pressed }) => [styles.card, { width }, pressed && styles.pressed]}>
        <ThemedView type="backgroundElement" style={styles.imageWrapper}>
          <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
        </ThemedView>
        <View style={styles.info}>
          <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
            {product.category}
          </ThemedText>
          <ThemedText type="smallBold" numberOfLines={2} style={styles.name}>
            {product.name}
          </ThemedText>
          <View style={styles.footerRow}>
            <ThemedText type="smallBold">${product.price.toFixed(2)}</ThemedText>
            <Pressable
              hitSlop={8}
              onPress={(event) => {
                event.preventDefault();
                onAddToCart(product);
              }}
              style={({ pressed }) => [
                styles.addButton,
                { backgroundColor: theme.tint },
                pressed && styles.pressed,
              ]}>
              <ThemedText type="smallBold" style={{ color: theme.tintText }}>
                +
              </ThemedText>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: Spacing.two,
  },
  pressed: {
    opacity: 0.7,
  },
  imageWrapper: {
    aspectRatio: 1,
    borderRadius: Spacing.three,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    gap: Spacing.half,
  },
  name: {
    minHeight: 40,
  },
  footerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.one,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
