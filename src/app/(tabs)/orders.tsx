import { FlatList, Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';
import { useOrders } from '@/context/orders-context';
import type { Order, OrderStatus } from '@/types/shop';

const STATUS_LABEL: Record<OrderStatus, string> = {
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function OrdersScreen() {
  const safeAreaInsets = useSafeAreaInsets();
  const { orders } = useOrders();

  const topInset = Platform.select({ web: Spacing.six }) ?? safeAreaInsets.top;
  const bottomInset = safeAreaInsets.bottom + BottomTabInset + Spacing.three;

  if (orders.length === 0) {
    return (
      <ThemedView style={[styles.screen, { paddingTop: topInset, paddingBottom: bottomInset }]}>
        <EmptyState
          title="No orders yet"
          message="Orders you place will show up here so you can track them."
        />
      </ThemedView>
    );
  }

  return (
    <FlatList
      style={styles.screen}
      data={orders}
      keyExtractor={(item) => item.id}
      contentContainerStyle={[
        styles.contentContainer,
        { paddingTop: topInset, paddingBottom: bottomInset },
      ]}
      ListHeaderComponent={
        <ThemedText type="title" style={styles.title}>
          Your Orders
        </ThemedText>
      }
      renderItem={({ item }: { item: Order }) => (
        <ThemedView type="backgroundElement" style={styles.card}>
          <View style={styles.cardHeader}>
            <ThemedText type="smallBold">{item.id}</ThemedText>
            <ThemedView type="backgroundSelected" style={styles.statusPill}>
              <ThemedText type="small">{STATUS_LABEL[item.status]}</ThemedText>
            </ThemedView>
          </View>
          <ThemedText type="small" themeColor="textSecondary">
            Placed {formatDate(item.placedAt)}
          </ThemedText>
          <ThemedText type="small" themeColor="textSecondary">
            {item.items.reduce((sum, entry) => sum + entry.quantity, 0)} item
            {item.items.reduce((sum, entry) => sum + entry.quantity, 0) === 1 ? '' : 's'}
          </ThemedText>
          <View style={styles.cardFooter}>
            <ThemedText type="smallBold">Total</ThemedText>
            <ThemedText type="smallBold">${item.total.toFixed(2)}</ThemedText>
          </View>
        </ThemedView>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: Spacing.three,
    gap: Spacing.three,
    maxWidth: MaxContentWidth,
    alignSelf: 'center',
    width: '100%',
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    marginBottom: Spacing.two,
  },
  card: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  statusPill: {
    borderRadius: Spacing.five,
    paddingHorizontal: Spacing.two,
    paddingVertical: 2,
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.two,
  },
});
