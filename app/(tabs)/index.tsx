import { View, TextInput, StyleSheet, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";

type Logins = {
    id: string;
    name: string;
    price: string;
};

export default function home() {
    const router = useRouter();

    const [homeName, sethomeName] = useState("");
    const [homePrice, sethomePrice] = useState("");

    async function addlogins() {
    const customerData = {
        customerId: homePrice, // เอารหัสลูกค้า
        products: [
            {
                id: Date.now().toString(),
                name: homeName, // ชื่อสินค้า
                price: homePrice,
            },
        ],
    };

    // บันทึกเป็น key "customer" ให้ตรงกับหน้า order
    await AsyncStorage.setItem("customer", JSON.stringify(customerData));

    sethomeName("");
    sethomePrice("");

    // ไปหน้า order
    router.push("/order");
}

    

    return (
        <View style={myStyle.bk1}>
            <Text style={myStyle.text1}>รายการสินค้า</Text>
            <TextInput
                value={homeName}
                onChangeText={sethomeName}
                style={myStyle.input}
            />

            <Text style={myStyle.text1}>รหัสลูกค้า</Text>
            <TextInput
                value={homePrice}
                onChangeText={sethomePrice}
                style={myStyle.input}
                secureTextEntry
            />
            <TouchableOpacity style={myStyle.btn} onPress={addlogins}>
                <Text style={myStyle.btnText}>Save data</Text>
            </TouchableOpacity>
        </View>
    );
}
const myStyle = StyleSheet.create({
    input: {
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
        borderColor: "#FFFFFF"
    },
    bk1: {
        backgroundColor:
            "#FFFFFF",
        flex: 1,
        padding: 30,
        justifyContent: "center"
    },
    btn: {
        backgroundColor: "#000000",
        paddingVertical: 6,
        alignItems: "center", borderWidth: 2, borderColor: "#000000", marginTop: 20, borderRadius: 10,
    }, btnText: { color: "white", fontSize: 15, fontWeight: "bold", }
})