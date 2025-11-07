// BusinessProfileScreen.js
import React from "react";
import { View, Text } from "react-native";
import { useRoute } from "@react-navigation/native";

export default function BusinessProfileScreen() {
  const route = useRoute();
  const { role } = route.params || {};

  return (
    <View>
      <Text style={{ fontSize: 15, fontWeight: "bold" , color:"black" }}>
        Welcome to {role} profile screen!
      </Text>
    </View>
  );
}
