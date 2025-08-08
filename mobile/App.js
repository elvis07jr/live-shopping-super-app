import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WebView } from 'react-native-webview';

export default function App() {
  const streamUrl = "https://www.tiktok.com/@fashionnova/live"; // Example live URL

  return (
    <View style={styles.container}>
      {/* Embedded Live Stream */}
      <WebView
        source={{ uri: streamUrl }}
        style={styles.webview}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingView={true}
      />

      {/* Product Overlay (Bottom) */}
      <View style={styles.overlay}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.productCard}>
            <Text style={styles.productName}>Red Dress</Text>
            <Text style={styles.productPrice}>$29.99</Text>
            <Text style={styles.buyButton}>🛒 Buy Now</Text>
          </View>
          <View style={styles.productCard}>
            <Text style={styles.productName}>Wireless Earbuds</Text>
            <Text style={styles.productPrice}>$49.99</Text>
            <Text style={styles.buyButton}>🛒 Buy Now</Text>
          </View>
        </ScrollView>
      </View>

      {/* Status Bar (Top) */}
      <View style={styles.statusBar}>
        <Text style={styles.liveBadge}>🔴 LIVE</Text>
        <Text style={styles.viewerCount}>1.2K Viewers</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  webview: {
    flex: 1,
  },
  overlay: {
    position: 'absolute',
    bottom: 80,
    left: 10,
    right: 10,
    height: 120,
  },
  productCard: {
    backgroundColor: '#fff',
    width: 160,
    padding: 12,
    borderRadius: 12,
    marginRight: 10,
    alignItems: 'center',
  },
  productName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1a1a1a',
  },
  productPrice: {
    fontSize: 16,
    color: '#FF003C',
    marginVertical: 6,
  },
  buyButton: {
    backgroundColor: '#FF003C',
    color: '#fff',
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
    fontWeight: 'bold',
  },
  statusBar: {
    position: 'absolute',
    top: 40,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  liveBadge: {
    color: '#fff',
    backgroundColor: '#FF003C',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
    fontWeight: 'bold',
  },
  viewerCount: {
    color: '#fff',
    marginLeft: 8,
    fontSize: 14,
  },
});
