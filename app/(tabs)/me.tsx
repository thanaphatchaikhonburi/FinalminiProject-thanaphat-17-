import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useState, useCallback } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFocusEffect, useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

type LoginType = {
  id: string;
  name: string;
  price: string;
};

export default function Me() {
  const [data, setData] = useState<LoginType[]>([]);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [])
  );

  async function loadData() {
    const stored = await AsyncStorage.getItem("logins");
    if (stored) {
      setData(JSON.parse(stored));
    }
  }

  async function handleLogout() {
    await AsyncStorage.removeItem("logins");
    setData([]);
    router.replace("/login");
  }

  const latestUser = data.length > 0 ? data[data.length - 1] : null;

  return (
    <View style={styles.container}>
      {latestUser ? (
        <View style={styles.card}>
          <Ionicons name="person-circle" size={100} color="#000000" />

          <Text style={styles.name}>{latestUser.name}</Text>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{latestUser.name}</Text>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.label}>Password</Text>
            <Text style={styles.value}>{latestUser.price}</Text>
          </View>

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <Text style={styles.empty}>โปรดลงชื่อเข้าใช้</Text>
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
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 20,
    color: "#333",
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#F4F6F8",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    color: "gray",
  },
  value: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  logoutBtn: {
    marginTop: 15,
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
});
