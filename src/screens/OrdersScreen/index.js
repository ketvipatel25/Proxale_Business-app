
import React from "react";
import { Image, Text, View, FlatList, TouchableOpacity } from "react-native";
import { hp, wp, fontSize, fontFamily } from "../../utils/helpers";
import { Images } from "../../assets";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const OrdersScreen = () => {
  const navigation = useNavigation();

  // 🧾 Dummy Data (you can replace with API data later)
  const orders = [
    {
      id: "1",
      date: "01 Jan,",
      time: "10:00PM",
      package: "2 Days Videography Package",
      customer: "Rohan Shah",
      amount: "Rs. 1000.00",
    },
    {
      id: "2",
      date: "02 Jan,",
      time: "02:30PM",
      package: "1 Day Photography Package",
      customer: "Priya Mehta",
      amount: "Rs. 750.00",
    },
    {
      id: "3",
      date: "03 Jan,",
      time: "05:00PM",
      package: "Full Wedding Coverage",
      customer: "Amit Patel",
      amount: "Rs. 5000.00",
    },
  ];

  // 🧩 Each Order Item
  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => navigation.navigate("OrderDetailsScreen")}
    >
      {/* DATE + VIEW ORDER */}
      <View
        style={{
          marginTop: hp(17),
          marginHorizontal: wp(20),
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              color: "#000",
              fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
            }}
          >
            {item.date}
          </Text>
          <Text
            style={{
              color: "#9B9B9B",
              fontSize: fontSize(11),
              fontWeight: "600",
              marginLeft: wp(4),
            }}
          >
            {item.time}
          </Text>
        </View>

        <Text
          style={{
            color: "#8225AF",
            fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
          }}
        >
          View Order Details
        </Text>
      </View>

      {/* IMAGE + PACKAGE */}
      <View
        style={{
          marginTop: hp(17),
          marginHorizontal: wp(20),
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <Image
          source={Images.order_image}
          style={{ width: 44, height: 44, resizeMode: "contain" }}
        />
        <View style={{ marginLeft: wp(15) }}>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
              
              fontFamily:fontFamily.poppins500
            }}
          >
            {item.package}
          </Text>
        </View>
      </View>

      {/* CUSTOMER + AMOUNT */}
      <View
        style={{
          marginHorizontal: wp(79),
          marginTop: hp(12),
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <View>
          <Text
            style={{
              color: "#959595",
              fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
            }}
          >
            Customer
          </Text>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
              fontFamily:fontFamily.poppins500
            }}
          >
            {item.customer}
          </Text>
        </View>

        <View>
          <Text
            style={{
              color: "#959595",
              fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
            }}
          >
            Amount
          </Text>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
              fontFamily:fontFamily.poppins500
            }}
          >
            {item.amount}
          </Text>
        </View>
      </View>

      {/* Divider */}
      <View
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#EEEEEE",
          marginTop: hp(19),
        }}
      />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          marginTop: hp(15),
          marginHorizontal: wp(17),
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={Images.back_icon}
            style={{ width: 14, height: 14, resizeMode: "contain" }}
          />
        </TouchableOpacity>

        <View style={{ flex: 1, alignItems: "center" }}>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
             fontFamily:fontFamily.poppins400
            }}
          >
            New Orders
          </Text>
        </View>
      </View>

      {/* Top Divider */}
      <View
        style={{
          width: "100%",
          borderColor: "#EEEEEE",
          borderWidth: 1,
          marginTop: hp(15),
        }}
      />

      {/* ✅ FlatList */}
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(30),
        }}
      />
    </SafeAreaView>
  );
};

export default OrdersScreen;

