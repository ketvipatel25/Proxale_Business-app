import React, { useState } from "react";
import {
  Image,
  Text,
  View,
  TextInput,
  StatusBar,
  Platform,
  TouchableOpacity,
} from "react-native";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import { Images } from "../../assets";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../utils/colors";
const LoginDetailsScreen = () => {
  const navigation = useNavigation();
  // State for editing mode
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [isEditingMobile, setIsEditingMobile] = useState(false);

  // State for values
  const [email, setEmail] = useState("star******@gmail.com");
  const [password, setPassword] = useState("**********");
  const [mobile, setMobile] = useState("******842");

  return (
<SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
        {/* Header */}
        <View
          style={{
            marginHorizontal: wp(22),
            marginTop: hp(15),
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TouchableOpacity onPress={()=>navigation.goBack()}>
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
              Login Details
            </Text>
          </View>
        </View>

        <View
          style={{
            width: "100%",
            borderWidth: 1,
            borderColor: "#F2F2F2",
            marginTop: hp(15),
          }}
        />

        {/* Email Field */}
        <View style={{ marginTop: hp(23), marginHorizontal: wp(17) }}>
          <Text
            style={{
              fontSize: fontSize(12),
              color: "#000000",
             fontFamily:fontFamily.poppins400
            }}
          >
            Email
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              top: hp(11),
            }}
          >
            {isEditingEmail ? (
              <TextInput
                value={email.replace(/\*/g, "")}
                onChangeText={setEmail}
                onBlur={() => setIsEditingEmail(false)}
                autoFocus
                style={{
                 fontSize: fontSize(17),
                  fontWeight: "700",
                  color: "#000000",
                  flex: 1,
                }}
              />
            ) : (
              <Text
                style={{
                  fontSize: fontSize(16),
                  color: "#000000",
                  fontFamily:fontFamily.poppins600
                }}
              >
                {email}
              </Text>
            )}

            {!isEditingEmail && (
              <TouchableOpacity onPress={() => setIsEditingEmail(true)}>
                <Image
                  source={Images.edit_icon}
                  style={{ width: hp(15.27), height: hp(15.27), resizeMode: "contain" }}
                />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              width: "100%",
              borderColor: "#E7E7E7",
              borderWidth: 1,
              marginTop: hp(20),
            }}
          />
        </View>

        {/* Password Field */}
        <View style={{ marginTop: hp(23), marginHorizontal: wp(17) }}>
          <Text
            style={{
              fontSize: fontSize(12),
              color: "#000000",
              fontFamily:fontFamily.poppins400
            }}
          >
            Password
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              top: hp(11),
            }}
          >
            {isEditingPassword ? (
              <TextInput
                value={password.replace(/\*/g, "")}
                onChangeText={setPassword}
                onBlur={() => setIsEditingPassword(false)}
                secureTextEntry
                autoFocus
                style={{
                  fontSize: fontSize(16),
                  fontFamily:fontFamily.poppins600,
                  color: "#000000",
                  flex: 1,
                }}
              />
            ) : (
              <Text
                style={{
                  fontSize: fontSize(16),
                  color: "#000000",
                  fontFamily:fontFamily.poppins600,
                }}
              >
                {password}
              </Text>
            )}

            {!isEditingPassword && (
              <TouchableOpacity onPress={() => setIsEditingPassword(true)}>
                <Image
                  source={Images.edit_icon}
                  style={{  width: hp(15.27), height: hp(15.27),  resizeMode: "contain" }}
                />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              width: "100%",
              borderColor: "#E7E7E7",
              borderWidth: 1,
              marginTop: hp(20),
            }}
          />
        </View>

        {/* Mobile Field */}
        <View style={{ marginTop: hp(24), marginHorizontal: wp(17) }}>
          <Text
            style={{
              fontSize: fontSize(12),
              color: "#000000",
              fontFamily:fontFamily.poppins400,
            }}
          >
            Mobile Number
          </Text>

          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              top: hp(11),
            }}
          >
            {isEditingMobile ? (
              <TextInput
                value={mobile.replace(/\*/g, "")}
                onChangeText={setMobile}
                onBlur={() => setIsEditingMobile(false)}
                keyboardType="number-pad"
                autoFocus
                style={{
                  fontSize: fontSize(16),
                   fontFamily:fontFamily.poppins600,
                  color: "#000000",
                  flex: 1,
                }}
              />
            ) : (
              <Text
                style={{
                  fontSize: fontSize(16),
                  color: "#000000",
                   fontFamily:fontFamily.poppins600,
                }}
              >
                {mobile}
              </Text>
            )}

            {!isEditingMobile && (
              <TouchableOpacity onPress={() => setIsEditingMobile(true)}>
                <Image
                  source={Images.edit_icon}
                  style={{ width: hp(15.27), height: hp(15.27),  resizeMode: "contain" }}
                />
              </TouchableOpacity>
            )}
          </View>

          <View
            style={{
              width: "100%",
              borderColor: "#E7E7E7",
              borderWidth: 1,
              marginTop: hp(20),
            }}
          />
        </View>
      </SafeAreaView>
  );
};

export default LoginDetailsScreen;
