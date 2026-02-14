import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons"
import AntDesign from '@expo/vector-icons/AntDesign';

export default function Layout() {
    return (
        <Tabs>
            <Tabs.Screen
                name="index"
                options={{
                    title: "HOME",
                    tabBarIcon: () => (
                        <Ionicons name="home" size={20} color="black" />
                    )
                }}
            />

            <Tabs.Screen
                name="login"
                options={{
                    title: "LOGIN",
                    tabBarIcon: () => (
                        <AntDesign name="login" size={20} color="black" />
                    )
                }}
            />
            <Tabs.Screen
                name="me"
                options={{
                    title: "USER",
                    tabBarIcon: () => (
                        <AntDesign name="user" size={20} color="black" />
                    )
                }}
            />
            <Tabs.Screen
                name="order"
                options={{
                    title: "ORDER",
                    tabBarIcon: () => (
                        <AntDesign name="shopping" size={20} color="black" />
                    )
                }}
            />
        </Tabs>
    )

}