import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Map Section */}
      <View style={styles.map}>
        <Text style={styles.mapTitle}>Track Your Order</Text>
      </View>

      {/* Status */}
      <View style={styles.statusContainer}>
        <View style={styles.statusItem}>
          <View style={styles.activeCircle}>
            <Text style={styles.circleText}>✓</Text>
          </View>
          <Text style={styles.statusLabel}>Confirmed</Text>
        </View>

        <View style={styles.lineGreen} />

        <View style={styles.statusItem}>
          <View style={styles.yellowCircle}>
            <Text>🍜</Text>
          </View>
          <Text style={styles.activeLabel}>Preparing</Text>
        </View>

        <View style={styles.lineGray} />

        <View style={styles.statusItem}>
          <View style={styles.grayCircle}>
            <Text>🛵</Text>
          </View>
          <Text style={styles.statusLabel}>Picked Up</Text>
        </View>

        <View style={styles.lineGray} />

        <View style={styles.statusItem}>
          <View style={styles.grayCircle}>
            <Text>🛍️</Text>
          </View>
          <Text style={styles.statusLabel}>Delivered</Text>
        </View>
      </View>

      {/* Restaurant */}
      <View style={styles.card}>
        <Text style={styles.restaurant}>Sangeeth Restaurant 🥗</Text>

        <Text style={styles.item}>• Cheese Burger 🍔</Text>
        <Text style={styles.item}>• French Fries 🍟</Text>
        <Text style={styles.item}>• Cold Drink 🥤</Text>
      </View>

      {/* Delivery Partner */}
      <View style={styles.deliveryCard}>
        <View style={styles.deliveryLeft}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>👩</Text>
          </View>

          <View>
            <Text style={styles.name}>Vyshali</Text>
            <Text style={styles.role}>Delivery Partner</Text>

            <View style={styles.ratingBox}>
              <Text style={styles.rating}>⭐ 4.8</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity style={styles.callButton}>
          <Text style={styles.callText}>📞 Call</Text>
        </TouchableOpacity>
      </View>

      {/* ETA */}
      <View style={styles.etaBox}>
        <Text style={styles.scooter}>🛵</Text>

        <View>
          <Text style={styles.arriving}>Arriving in</Text>
          <Text style={styles.time}>20 mins</Text>
        </View>

        <Text style={styles.clock}>⏱️</Text>
      </View>

      {/* Track Button */}
      <TouchableOpacity style={styles.trackButton}>
        <Text style={styles.trackText}>📍 Track Order ›</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 18,
  },

  map: {
    height: 180,
    backgroundColor: "#dfefff",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  mapTitle: {
    fontSize: 34,
    fontWeight: "bold",
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },

  statusItem: {
    alignItems: "center",
  },

  activeCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "green",
    justifyContent: "center",
    alignItems: "center",
  },

  yellowCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#f7c600",
    justifyContent: "center",
    alignItems: "center",
  },

  grayCircle: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },

  circleText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },

  lineGreen: {
    height: 4,
    width: 40,
    backgroundColor: "green",
  },

  lineGray: {
    height: 4,
    width: 40,
    backgroundColor: "#ccc",
  },

  statusLabel: {
    marginTop: 8,
    fontSize: 12,
  },

  activeLabel: {
    marginTop: 8,
    fontSize: 12,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 22,
    marginBottom: 20,
  },

  restaurant: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  item: {
    fontSize: 20,
    color: "#555",
    marginBottom: 14,
  },

  deliveryCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  deliveryLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ff5c8a",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 16,
  },

  avatarText: {
    fontSize: 40,
  },

  name: {
    fontSize: 28,
    fontWeight: "bold",
  },

  role: {
    fontSize: 18,
    color: "#666",
    marginTop: 4,
  },

  ratingBox: {
    marginTop: 10,
    backgroundColor: "#eef7e8",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: "flex-start",
  },

  rating: {
    color: "#4c8c2b",
    fontWeight: "bold",
    fontSize: 18,
  },

  callButton: {
    backgroundColor: "green",
    paddingHorizontal: 24,
    paddingVertical: 18,
    borderRadius: 16,
  },

  callText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 24,
  },

  etaBox: {
    backgroundColor: "#edf5e8",
    borderRadius: 20,
    padding: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  scooter: {
    fontSize: 40,
  },

  arriving: {
    fontSize: 22,
    color: "green",
  },

  time: {
    fontSize: 48,
    fontWeight: "bold",
    color: "green",
  },

  clock: {
    fontSize: 40,
  },

  trackButton: {
    backgroundColor: "#000",
    padding: 22,
    borderRadius: 22,
    alignItems: "center",
  },

  trackText: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "bold",
  },
});
