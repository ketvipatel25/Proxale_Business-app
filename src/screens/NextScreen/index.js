import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { hp, fontFamily } from "../../utils/helpers";
const NextScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>This is Next Screen </Text>
    </View>
  );
};

export default NextScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
  },
  text: {
    fontSize: 22,
    // fontWeight: "600",
    // fontFamily: fontFamily.poppins600,
    fontFamily: fontFamily.poppins400,
    height: hp(50),
  },
});