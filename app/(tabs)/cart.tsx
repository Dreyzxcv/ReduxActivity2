import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import {
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartTotalPrice,
  selectCartTotalQuantity,
} from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

export default function CartScreen() {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const totalItems = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.title}>Cart</ThemedText>
        <Link href="/">
          <Link.Trigger>
            <ThemedText style={styles.backLink}>← Continue shopping</ThemedText>
          </Link.Trigger>
        </Link>
      </View>

      <View style={styles.divider} />

      {items.length === 0 ? (
        <View style={styles.emptyState}>
          <ThemedText style={styles.emptyIcon}>○</ThemedText>
          <ThemedText style={styles.emptyText}>Your cart is empty</ThemedText>
          <Link href="/">
            <Link.Trigger>
              <ThemedText style={styles.emptyLink}>
                Browse products →
              </ThemedText>
            </Link.Trigger>
          </Link>
        </View>
      ) : (
        <>
          {/* Section label */}
          <ThemedText style={styles.sectionLabel}>
            {totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"}
          </ThemedText>

          {/* Items */}
          {items.map((item, index) => (
            <View key={item.id}>
              <View style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <ThemedText style={styles.itemName}>{item.name}</ThemedText>
                  <ThemedText style={styles.itemDesc}>
                    {item.description}
                  </ThemedText>
                  <ThemedText style={styles.itemQty}>
                    Qty {item.quantity}
                  </ThemedText>
                </View>
                <View style={styles.itemRight}>
                  <ThemedText style={styles.itemSubtotal}>
                    ${(item.quantity * item.price).toFixed(2)}
                  </ThemedText>
                  <ThemedText style={styles.itemUnitPrice}>
                    ${item.price.toFixed(2)} ea
                  </ThemedText>
                  <Pressable onPress={() => dispatch(removeFromCart(item.id))}>
                    <ThemedText style={styles.removeText}>Remove</ThemedText>
                  </Pressable>
                </View>
              </View>
              {index < items.length - 1 && <View style={styles.itemDivider} />}
            </View>
          ))}

          <View style={styles.divider} />

          {/* Order summary */}
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <ThemedText style={styles.summaryLabel}>Subtotal</ThemedText>
              <ThemedText style={styles.summaryValue}>
                ${totalPrice.toFixed(2)}
              </ThemedText>
            </View>
            <View style={styles.summaryRow}>
              <ThemedText style={styles.summaryLabel}>Shipping</ThemedText>
              <ThemedText style={styles.summaryValue}>Free</ThemedText>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <ThemedText style={styles.totalLabel}>Total</ThemedText>
              <ThemedText style={styles.totalValue}>
                ${totalPrice.toFixed(2)}
              </ThemedText>
            </View>
          </View>

          {/* Checkout button */}
          <Pressable style={styles.checkoutBtn}>
            <ThemedText style={styles.checkoutText}>Checkout</ThemedText>
          </Pressable>

          {/* Clear cart */}
          <Pressable
            style={styles.clearBtn}
            onPress={() => dispatch(clearCart())}
          >
            <ThemedText style={styles.clearText}>Clear cart</ThemedText>
          </Pressable>
        </>
      )}

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    backgroundColor: "#ffffff",
  },
  container: {
    paddingHorizontal: 24,
    paddingTop: 64,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: "#0a0a0a",
  },
  backLink: {
    fontSize: 13,
    color: "#888",
  },
  divider: {
    height: 1,
    backgroundColor: "#e8e8e8",
    marginBottom: 20,
  },
  emptyState: {
    alignItems: "center",
    paddingTop: 64,
    gap: 12,
  },
  emptyIcon: {
    fontSize: 40,
    color: "#ddd",
  },
  emptyText: {
    fontSize: 16,
    color: "#aaa",
    fontWeight: "500",
  },
  emptyLink: {
    fontSize: 14,
    fontWeight: "600",
    color: "#0a0a0a",
    marginTop: 8,
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#aaa",
    marginBottom: 16,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 18,
  },
  itemInfo: {
    flex: 1,
    paddingRight: 16,
    gap: 4,
  },
  itemName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0a0a0a",
  },
  itemDesc: {
    fontSize: 13,
    color: "#888",
  },
  itemQty: {
    fontSize: 12,
    color: "#aaa",
    marginTop: 4,
  },
  itemRight: {
    alignItems: "flex-end",
    gap: 4,
  },
  itemSubtotal: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0a0a0a",
  },
  itemUnitPrice: {
    fontSize: 12,
    color: "#aaa",
  },
  removeText: {
    fontSize: 12,
    color: "#c0392b",
    marginTop: 8,
  },
  itemDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },
  summary: {
    gap: 12,
    marginBottom: 28,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: {
    fontSize: 14,
    color: "#888",
  },
  summaryValue: {
    fontSize: 14,
    color: "#0a0a0a",
  },
  totalRow: {
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#e8e8e8",
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0a0a0a",
  },
  totalValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0a0a0a",
  },
  checkoutBtn: {
    backgroundColor: "#0a0a0a",
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 12,
  },
  checkoutText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#ffffff",
    letterSpacing: 0.3,
  },
  clearBtn: {
    paddingVertical: 14,
    alignItems: "center",
  },
  clearText: {
    fontSize: 13,
    color: "#aaa",
  },
  bottomSpacer: {
    height: 24,
  },
});
