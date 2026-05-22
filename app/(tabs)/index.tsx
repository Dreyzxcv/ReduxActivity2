import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

import { ThemedText } from "@/components/themed-text";
import {
  addToCart,
  selectCartTotalPrice,
  selectCartTotalQuantity,
} from "@/store/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

const products = [
  {
    id: "coffee-mug",
    name: "Coffee Mug",
    description: "A cozy mug for your favorite drink.",
    price: 9.99,
  },
  {
    id: "notebook",
    name: "Notebook",
    description: "A stylish notebook for daily notes.",
    price: 12.5,
  },
  {
    id: "travel-bottle",
    name: "Travel Bottle",
    description: "Keep your water cold all day.",
    price: 18.0,
  },
  {
    id: "headphones",
    name: "Headphones",
    description: "Wireless headphones for music and calls.",
    price: 45.0,
  },
];

function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const itemCount = useAppSelector(selectCartTotalQuantity);
  const totalPrice = useAppSelector(selectCartTotalPrice);

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      style={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <ThemedText style={styles.logo}>shop.</ThemedText>
        <Link href="/cart">
          <Link.Trigger>
            <View style={styles.cartBadge}>
              <ThemedText style={styles.cartBadgeText}>{itemCount}</ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Cart summary strip */}
      {itemCount > 0 && (
        <View style={styles.summaryStrip}>
          <ThemedText style={styles.summaryText}>
            {itemCount} {itemCount === 1 ? "item" : "items"} ·{" "}
            {formatPrice(totalPrice)}
          </ThemedText>
          <Link href="/cart">
            <Link.Trigger>
              <ThemedText style={styles.summaryLink}>View cart →</ThemedText>
            </Link.Trigger>
          </Link>
        </View>
      )}

      {/* Section label */}
      <ThemedText style={styles.sectionLabel}>ALL PRODUCTS</ThemedText>

      {/* Product list */}
      {products.map((product, index) => (
        <View key={product.id}>
          <View style={styles.productRow}>
            <View style={styles.productInfo}>
              <ThemedText style={styles.productName}>{product.name}</ThemedText>
              <ThemedText style={styles.productDesc}>
                {product.description}
              </ThemedText>
            </View>
            <View style={styles.productRight}>
              <ThemedText style={styles.productPrice}>
                {formatPrice(product.price)}
              </ThemedText>
              <Pressable
                style={({ pressed }) => [
                  styles.addBtn,
                  pressed && styles.addBtnPressed,
                ]}
                onPress={() => dispatch(addToCart(product))}
              >
                <ThemedText style={styles.addBtnText}>+</ThemedText>
              </Pressable>
            </View>
          </View>
          {index < products.length - 1 && <View style={styles.itemDivider} />}
        </View>
      ))}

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
  logo: {
    fontSize: 26,
    fontWeight: "700",
    letterSpacing: -0.5,
    color: "#0a0a0a",
  },
  cartBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#0a0a0a",
    alignItems: "center",
    justifyContent: "center",
  },
  cartBadgeText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#ffffff",
  },
  divider: {
    height: 1,
    backgroundColor: "#e8e8e8",
    marginBottom: 20,
  },
  summaryStrip: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 28,
  },
  summaryText: {
    fontSize: 13,
    color: "#555",
  },
  summaryLink: {
    fontSize: 13,
    fontWeight: "600",
    color: "#0a0a0a",
  },
  sectionLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    color: "#aaa",
    marginBottom: 16,
  },
  productRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 18,
  },
  productInfo: {
    flex: 1,
    paddingRight: 16,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#0a0a0a",
    marginBottom: 4,
  },
  productDesc: {
    fontSize: 13,
    color: "#888",
    lineHeight: 18,
  },
  productRight: {
    alignItems: "flex-end",
    gap: 10,
  },
  productPrice: {
    fontSize: 15,
    fontWeight: "600",
    color: "#0a0a0a",
  },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#0a0a0a",
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnPressed: {
    backgroundColor: "#0a0a0a",
  },
  addBtnText: {
    fontSize: 18,
    fontWeight: "300",
    color: "#0a0a0a",
    lineHeight: 22,
  },
  itemDivider: {
    height: 1,
    backgroundColor: "#f0f0f0",
  },
  bottomSpacer: {
    height: 24,
  },
});
