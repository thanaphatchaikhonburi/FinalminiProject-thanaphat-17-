import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type ProductType = {
  id: string;
  name: string;
  price: string;
};

type CustomerType = {
  customerId: string;
  products: ProductType[];
};

export default function Order() {
  const [data, setData] = useState<CustomerType | null>(null);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const stored = await AsyncStorage.getItem("customer");
    if (stored) {
      setData(JSON.parse(stored));
    }
  }

  async function handleLogout() {
    await AsyncStorage.removeItem("customer");
    setData(null);
    router.replace("/login");
  }

  return (
    <View style={styles.container}>
      {data ? (
        <View style={styles.card}>
          <Ionicons name="receipt-outline" size={100} color="#000000" />

          <Text style={styles.customerId}>
            รหัสลูกค้า: {data.customerId}
          </Text>

          <Text style={styles.title}>รายการสินค้า</Text>

          <FlatList
            data={data.products}
            keyExtractor={(item) => item.id}
            style={{ width: "100%" }}
            renderItem={({ item }) => (
              <View style={styles.productBox}>
                <Text style={styles.productName}>{item.name}</Text>
            
              </View>
            )}
          />

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>ยกเลิก</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.empty}>ไม่มีข้อมูลออเดอร์</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EAF1F8",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  customerId: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 15,
    color: "#333",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 10,
  },
  productPrice: {
    fontSize: 14,
    color: "gray",
  },
  logoutBtn: {
    marginTop: 10,
    backgroundColor: "#000000",
    paddingVertical: 10,
    paddingHorizontal: 40,
    borderRadius: 10,
  },
  logoutText: {
    color: "white",
    fontWeight: "bold",
  },
  empty: {
    fontSize: 16,
    color: "gray",
  },
   productBox: {
    width: "100%",
    backgroundColor: "#F4F6F8",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  }
});