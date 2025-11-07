import React from "react";
import { View, Text, TextInput, Image, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ProxaleLogo } from "../../../assets";
import { hp, fontFamily, wp, fontSize } from "../../../utils/helpers";
import GradientButton from "../../../components/GradientButton";
import email_icon from '../../../assets/images/email_icon_image.png';
import lock_icon from '../../../assets/images/lock_icon_image.png';
import { useNavigation } from "@react-navigation/native";

const BusinessOwnerScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ flexGrow: 1, justifyContent: "space-between" }}
        >
          {/* Top Section */}
          <View>
            <View style={{ marginTop: hp(10), left: 17 }}>
              <ProxaleLogo />
            </View>

            <View style={{ marginTop: hp(108), alignItems: 'center' }}>
              <Text
                style={{
                  color: "#000000",
                  fontFamily:fontFamily.poppins600,
                  fontSize: fontSize(24),
                }}
              >
                Sign In
              </Text>
              <Text
                style={{
                  color: "#000000",
                  fontFamily:fontFamily.poppins400,
                  fontSize: fontSize(14),
                  marginTop: hp(5),
                }}
              >
                as Business Owner
              </Text>
            </View>

            {/* Email Input */}
            <View
              style={{
                height: hp(50),
                marginHorizontal: wp(37),
                borderWidth: 1,
                borderColor: "#EBEBEB",
                borderRadius: wp(100),
                marginTop: hp(92),
              }}
            >
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Image
                  source={email_icon}
                  style={{
                    width: wp(18.18),
                    height: hp(14),
                    resizeMode: "contain",
                    left: wp(25),
                  }}
                />
                <TextInput
                  placeholder="Enter Email or Mobile Number"
                  placeholderTextColor={"#000000"}
                  style={{
                    fontSize: fontSize(14),
                    color: "#000000",
                    fontFamily:fontFamily.poppins400,
                    marginLeft: wp(40),
                    flex: 1,
                    includeFontPadding:false,
                    textAlignVertical:"center"
                  }}
                />
              </View>
            </View>

            {/* Password Input */}
            <View
              style={{
                height: hp(50),
                marginHorizontal: wp(37),
                borderWidth: 1,
                borderColor: "#EBEBEB",
                borderRadius: wp(100),
                marginTop: hp(15),
              }}
            >
              <View style={{ alignItems: "center", flexDirection: "row" }}>
                <Image
                  source={lock_icon}
                  style={{
                    width: wp(13),
                    height: hp(16),
                    resizeMode: "contain",
                    left: wp(24),
                  }}
                />
                <TextInput
                  placeholder="Enter Password"
                  placeholderTextColor={"#000000"}
                  secureTextEntry
                  style={{
                    fontFamily:fontFamily.poppins400,
                    fontSize: fontSize(14),
                    color: "#000000",
                    marginLeft: wp(40),
                    flex: 1,
                    includeFontPadding:false,
                    textAlignVertical:"center"
                  }}
                />
              </View>
            </View>

            {/* Login Button */}
            <View style={{ marginHorizontal: wp(37), marginTop: hp(13) }}>
              <GradientButton
                title="Login"
                type="filled"
                onPress={() => navigation.navigate("selectAccount")}
              />
            </View>
          </View>

          {/* Reset Password Button */}
          <View style={{ marginHorizontal: wp(37), marginBottom: hp(20) }}>
            <GradientButton
              type="outfill"
              title={"Reset Password"}
              buttonStyle={{ width: "100%" }}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default BusinessOwnerScreen;
