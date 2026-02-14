import { View, TextInput, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

type Logins = {
  id: string;
  name: string;
  price: string;
};

export default function Login() {
  const router = useRouter();

  const [loginsName, setloginsName] = useState("");
  const [loginsPrice, setloginsPrice] = useState("");

  async function addlogins() {
    const newLogin: Logins = {
      id: Date.now().toString(),
      name: loginsName,
      price: loginsPrice,
    };

    const oldData = await AsyncStorage.getItem("logins");
    const parsedData = oldData ? JSON.parse(oldData) : [];

    const updatedData = [...parsedData, newLogin];

    await AsyncStorage.setItem("logins", JSON.stringify(updatedData));

    setloginsName("");
    setloginsPrice("");

    // 🔥 เปลี่ยนหน้าไป me
    router.push("/me");
  }

  return (
    <View style={myStyle.bk1}>
      <Text style={myStyle.text1}>Email</Text>
      <TextInput
        value={loginsName}
        onChangeText={setloginsName}
        style={myStyle.input}
      />

      <Text style={myStyle.text1}>Password</Text>
      <TextInput
        value={loginsPrice}
        onChangeText={setloginsPrice}
        style={myStyle.input}
        secureTextEntry
      />

      <TouchableOpacity style={myStyle.btn} onPress={addlogins}>
        <Text style={myStyle.btnText}>Log in</Text>
      </TouchableOpacity>
    </View>
  );
}
const myStyle = StyleSheet.create({ 
    input:{ 
        width: "100%",
         borderWidth: 1,
          backgroundColor: "#FFFFFF", 
          borderColor: "#DCDCDC", 
          marginBottom: 15, 
        }, 
          text1: {
             width: "100%", 
             color: "black", 
             fontSize: 13, 
             fontWeight: "bold",
              textAlign: "left",
              borderWidth: 2, 
              height: 30, 
              backgroundColor: "#FFFFFF",
               borderColor:"#FFFFFF" },
                bk1: {
                     backgroundColor: 
                     "#FFFFFF", 
                     flex: 1,
                      padding: 30, 
                      justifyContent: "center" }, 
                      btn: { 
                        backgroundColor: "#000000",
                         paddingVertical: 6,
                          alignItems: "center", borderWidth: 2, borderColor: "#000000", marginTop: 20, borderRadius:10, }, btnText: { color: "white", fontSize: 15, fontWeight: "bold", } })