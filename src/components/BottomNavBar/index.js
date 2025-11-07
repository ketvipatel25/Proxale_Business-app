// components/BottomTab.js
import React from "react";
import { View, Text, TouchableOpacity, Image } from "react-native";
import LinearGradient from "react-native-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import { wp, hp, fontFamily } from "../../utils/helpers";
import { Images } from "../../assets";

const GradientIconText = ({ source, label, isActive }) => {
  if (!isActive) {
    return (
      <>
        {/* Normal Icon */}
        <Image
          source={source}
          style={{
            width: wp(20),
            height: hp(20),
            resizeMode: "contain",
            tintColor: "#000",
          }}
        />
        {/* Normal Text */}
        <Text
          style={{
            color: "#000",
            fontSize: 8,
            fontWeight: "400",
            fontFamily: fontFamily.regular,
            marginTop: 4, 
          }}
        >
          {label}
        </Text>
      </>
    );
  }

  return (
    <>
      {/* Gradient Icon */}
      <MaskedView
        maskElement={
          <Image
            source={source}
            style={{
              width: wp(20),
              height: hp(20),
              resizeMode: "contain",
              tintColor: "white", 
            }}
          />
        }
      >
        <LinearGradient
          colors={["#8225AF", "#0F52BA"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{ width: wp(20), height: hp(20) }}
        />
      </MaskedView>

      {/* Gradient Text */}
      <MaskedView
        maskElement={
          <Text
            style={{
              fontSize: 8,
              fontWeight: "400",
              fontFamily: fontFamily.regular,
              marginTop: 4, 
              color: "white",
            }}
          >
            {label}
          </Text>
        }
      >
        <LinearGradient
          colors={["#8225AF", "#0F52BA"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Text
            style={{
              opacity: 0, // Mask purpose
              fontSize: 8,
              fontWeight: "400",
              fontFamily: fontFamily.regular,
              marginTop: 4,
            }}
          >
            {label}
          </Text>
        </LinearGradient>
      </MaskedView>
    </>
  );
};

const BottomNavBar = ({ onTabPress, activeTab }) => {
  return (
    <View
      style={{
        // borderTopWidth: 1,
        // borderColor: "#E5E5E5",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
        paddingVertical: hp(20),
        backgroundColor: "#fff",
        // position: "absolute",
        marginTop:20,
        bottom:30,
        left: 0,
      }}
    >
      {/* Home */}
      <TouchableOpacity style={{ alignItems: "center"  }} onPress={() => onTabPress("Home")}>
        <GradientIconText source={Images.home_icon1} label="Home" isActive={activeTab === "Home"} />
      </TouchableOpacity>

      {/* Search */}
      <TouchableOpacity style={{ alignItems: "center" }} onPress={() => onTabPress("Search")}>
        <GradientIconText source={Images.search_icon} label="Search" isActive={activeTab === "Search"} />
      </TouchableOpacity>

      {/* Chat */}
      <TouchableOpacity style={{ alignItems: "center" }} onPress={() => onTabPress("Chat")}>
        <GradientIconText source={Images.chat_icon} label="Chat" isActive={activeTab === "Chat"} />
      </TouchableOpacity>

      {/* Booking */}
      <TouchableOpacity style={{ alignItems: "center" }} onPress={() => onTabPress("Booking")}>
        <GradientIconText source={Images.booking_icon} label="Booking" isActive={activeTab === "Booking"} />
      </TouchableOpacity>

      {/* Profile */}
      <TouchableOpacity style={{ alignItems: "center" }} onPress={() => onTabPress("Profile")}>
        <GradientIconText source={Images.profile_icon} label="Profile" isActive={activeTab === "Profile"} />
      </TouchableOpacity>
    </View>
  );
};

export default BottomNavBar;
