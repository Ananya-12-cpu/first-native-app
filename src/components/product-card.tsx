import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useResponsive } from '@/hooks/use-responsive';
import { useTheme } from '@/hooks/use-theme';
import type { Product } from '@/types/shop';

type ProductCardProps = {
  product: Product;
  onAddToCart: (product: Product) => void;
  width: number;
};

const MOBILE_IMAGE_SIZE = 120;

export function ProductCard({ product, onAddToCart, width }: ProductCardProps) {
  const theme = useTheme();
  const { isMobile, isTablet } = useResponsive();

  const addButton = (
    <Pressable
      hitSlop={10}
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
  );

  // Mobile: a "ticket stub" row card — image and info separated by a
  // torn-perforation divider, price shown as a tilted stamp.
  // The outer Pressable is cloned by Link's `asChild`, which drops a
  // function-valued `style` prop on web — so sizing must come from a plain
  // View wrapper outside the Link, not from `{ width }` on the Pressable.
  if (isMobile) {
    return (
      <View style={{ width }}>
        <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
          <Pressable style={({ pressed }) => [styles.ticketCard, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.ticketCardFill}>
              <View style={styles.ticketImageWrapper}>
                <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
              </View>
              <View style={styles.ticketDivider} />
              <View
                style={[
                  styles.ticketNotch,
                  styles.ticketNotchTop,
                  { backgroundColor: theme.background },
                ]}
              />
              <View
                style={[
                  styles.ticketNotch,
                  styles.ticketNotchBottom,
                  { backgroundColor: theme.background },
                ]}
              />
              <View style={styles.ticketInfo}>
                <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                  {product.category}
                </ThemedText>
                <ThemedText type="smallBold" numberOfLines={2} style={styles.name}>
                  {product.name}
                </ThemedText>
                <View style={styles.footerRow}>
                  <View style={[styles.priceStamp, { borderColor: theme.tint }]}>
                    <ThemedText type="smallBold" style={{ color: theme.tint }}>
                      ${product.price.toFixed(2)}
                    </ThemedText>
                  </View>
                  {addButton}
                </View>
              </View>
            </ThemedView>
          </Pressable>
        </Link>
      </View>
    );
  }

  // Tablet: a slightly tilted card with an overlapping ribbon tag and a
  // floating add button that spills off the image corner.
  if (isTablet) {
    return (
      <View style={{ width }}>
        <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
          <Pressable style={({ pressed }) => [styles.tiltCard, pressed && styles.pressed]}>
            <ThemedView type="backgroundElement" style={styles.tiltCardFill}>
              <View style={styles.tiltImageWrapper}>
                <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
                <View style={[styles.ribbon, { backgroundColor: theme.tint }]}>
                  <ThemedText type="small" numberOfLines={1} style={{ color: theme.tintText }}>
                    {product.category}
                  </ThemedText>
                </View>
                <View style={[styles.floatingAddButton, { backgroundColor: theme.tint }]}>
                  <Pressable
                    hitSlop={8}
                    onPress={(event) => {
                      event.preventDefault();
                      onAddToCart(product);
                    }}
                    style={({ pressed }) => [styles.floatingAddButtonInner, pressed && styles.pressed]}>
                    <ThemedText type="smallBold" style={{ color: theme.tintText }}>
                      +
                    </ThemedText>
                  </Pressable>
                </View>
              </View>
              <View style={styles.tiltInfo}>
                <ThemedText type="smallBold" numberOfLines={2} style={styles.name}>
                  {product.name}
                </ThemedText>
                <ThemedText type="smallBold">${product.price.toFixed(2)}</ThemedText>
              </View>
            </ThemedView>
          </Pressable>
        </Link>
      </View>
    );
  }

  // Desktop: a circular product portrait floating over a rotated accent
  // block, with the price pinned as a corner ribbon.
  return (
    <View style={{ width }}>
      <Link href={{ pathname: '/product/[id]', params: { id: product.id } }} asChild>
        <Pressable style={({ pressed }) => [styles.orbitCard, pressed && styles.pressed]}>
          <ThemedView type="backgroundElement" style={styles.orbitCardFill}>
            <View style={styles.orbitImageStage}>
              <View style={[styles.orbitAccent, { backgroundColor: theme.tint, opacity: 0.15 }]} />
              <View style={styles.orbitImageWrapper}>
                <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" />
              </View>
              <View style={[styles.priceRibbon, { backgroundColor: theme.tint }]}>
                <ThemedText type="small" style={{ color: theme.tintText }}>
                  ${product.price.toFixed(2)}
                </ThemedText>
              </View>
            </View>
            <View style={styles.orbitInfo}>
              <ThemedText type="small" themeColor="textSecondary" numberOfLines={1}>
                {product.category}
              </ThemedText>
              <View style={styles.orbitNameBox}>
                <ThemedText type="smallBold" numberOfLines={2} style={styles.orbitName}>
                  {product.name}
                </ThemedText>
              </View>
              {addButton}
            </View>
          </ThemedView>
        </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  pressed: {
    opacity: 0.7,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  name: {
    height: 40,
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

  // Mobile ticket-stub card.
  ticketCard: {
    overflow: 'visible',
  },
  ticketCardFill: {
    flexDirection: 'row',
    height: MOBILE_IMAGE_SIZE,
    borderRadius: Spacing.three,
    overflow: 'visible',
  },
  ticketImageWrapper: {
    width: MOBILE_IMAGE_SIZE,
    height: MOBILE_IMAGE_SIZE,
    borderTopLeftRadius: Spacing.three,
    borderBottomLeftRadius: Spacing.three,
    overflow: 'hidden',
  },
  ticketDivider: {
    width: 0,
    borderLeftWidth: 2,
    borderLeftColor: 'rgba(128,128,128,0.35)',
    borderStyle: 'dashed',
    marginVertical: Spacing.two,
  },
  ticketNotch: {
    position: 'absolute',
    left: MOBILE_IMAGE_SIZE - 10,
    width: 20,
    height: 20,
    borderRadius: 10,
  },
  ticketNotchTop: {
    top: -10,
  },
  ticketNotchBottom: {
    bottom: -10,
  },
  ticketInfo: {
    flex: 1,
    gap: Spacing.half,
    justifyContent: 'center',
    padding: Spacing.two,
  },
  priceStamp: {
    borderWidth: 1.5,
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
    transform: [{ rotate: '-4deg' }],
  },

  // Tablet tilted card.
  tiltCard: {
    transform: [{ rotate: '-1.5deg' }],
  },
  tiltCardFill: {
    gap: Spacing.two,
    borderRadius: Spacing.three,
    paddingBottom: Spacing.two,
    boxShadow: '0px 6px 10px rgba(0, 0, 0, 0.15)',
  },
  tiltImageWrapper: {
    aspectRatio: 1,
    borderRadius: Spacing.three,
    overflow: 'visible',
  },
  ribbon: {
    position: 'absolute',
    top: 10,
    left: -12,
    paddingHorizontal: Spacing.two,
    paddingVertical: 4,
    borderRadius: 4,
    transform: [{ rotate: '-18deg' }],
  },
  floatingAddButton: {
    position: 'absolute',
    bottom: -16,
    right: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0px 3px 4px rgba(0, 0, 0, 0.25)',
  },
  floatingAddButtonInner: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tiltInfo: {
    gap: Spacing.half,
    paddingHorizontal: Spacing.two,
  },

  // Desktop orbit card.
  orbitCard: {
    overflow: 'visible',
  },
  orbitCardFill: {
    gap: Spacing.one,
    borderRadius: Spacing.three,
    paddingBottom: Spacing.two,
    overflow: 'visible',
  },
  orbitImageStage: {
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbitAccent: {
    position: 'absolute',
    width: '65%',
    height: '65%',
    borderRadius: Spacing.two,
    transform: [{ rotate: '45deg' }],
  },
  orbitImageWrapper: {
    width: '78%',
    height: '78%',
    borderRadius: 999,
    overflow: 'hidden',
  },
  priceRibbon: {
    position: 'absolute',
    top: 8,
    right: -8,
    paddingHorizontal: Spacing.two,
    paddingVertical: 4,
    borderRadius: 4,
    transform: [{ rotate: '5deg' }],
  },
  orbitInfo: {
    gap: Spacing.half,
    paddingHorizontal: Spacing.two,
    alignItems: 'center',
  },
  orbitNameBox: {
    height: 40,
    width: '100%',
    justifyContent: 'center',
  },
  orbitName: {
    textAlign: 'center',
  },
});
