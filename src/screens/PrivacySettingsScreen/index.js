import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  TouchableOpacity,
  FlatList,
} from "react-native";
import { fontFamily, hp, wp } from "../../utils/helpers";
import { Images } from "../../assets";
import { useNavigation } from "@react-navigation/native";
import { fontSize } from "../../utils/helpers";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../utils/colors";

const PrivacySettingsScreen = () => {
  const navigation = useNavigation();
  const [selectedOptions, setSelectedOptions] = useState({
    mobile: "all",
    email: "all",
  });

  // 📋 Data for FlatList
  const privacyOptions = [
    {
      id: "1",
      title: "Who can view Mobile Number?",
      key: "mobile",
    },
    {
      id: "2",
      title: "Who can see email address?",
      key: "email",
    },
    
  ];

  const handleSelect = (sectionKey, option) => {
    setSelectedOptions((prev) => ({ ...prev, [sectionKey]: option }));
  };

  // 🔁 Render function for FlatList
  const renderItem = ({ item }) => (
    <View>
      {/* Section title */}
      <View
        style={{
          marginTop: hp(23),
          marginHorizontal: wp(17),
        }}
      >
        <Text
          style={{
            color: "#000000",
            fontSize: fontSize(12),
           fontFamily:fontFamily.poppins600
          }}
        >
          {item.title}
        </Text>
      </View>

      {/* Option 1 */}
      <TouchableOpacity
        onPress={() => handleSelect(item.key, "all")}
        style={{
          marginHorizontal: wp(17),
          marginTop: hp(19),
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 16,
            height: 16,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#000000",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {selectedOptions[item.key] === "all" && (
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: "#0F52BA",
              }}
            />
          )}
        </View>

        <Text
          style={{
            color: "#000000",
            fontSize: fontSize(16),
            fontFamily:fontFamily.poppins400,
            left: wp(14),
          }}
        >
          Visible to all
        </Text>
      </TouchableOpacity>

      {/* Option 2 */}
      <TouchableOpacity
        onPress={() => handleSelect(item.key, "customers")}
        style={{
          marginHorizontal: wp(17),
          marginTop: hp(10),
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View
          style={{
            width: 16,
            height: 16,
            borderRadius: 8,
            borderWidth: 1,
            borderColor: "#000000",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {selectedOptions[item.key] === "customers" && (
            <View
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: "#0F52BA",
              }}
            />
          )}
        </View>

        <Text
          style={{
            color: "#000000",
            fontSize: fontSize(16),
           fontFamily:fontFamily.poppins400,
            left: wp(14),
          }}
        >
          Only visible to customers
        </Text>
      </TouchableOpacity>

      {/* Divider */}
      <View
        style={{
          marginHorizontal: wp(25),
          borderWidth: 1,
          borderColor: "#E7E7E7",
          marginTop: hp(23),
        }}
      />
    </View>
  );

  return (
    <SafeAreaView style={{flex:1,backgroundColor:colors.white}}>
      {/* Header */}
      <View
        style={{
          marginTop: hp(15),
          marginHorizontal: wp(22),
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
            Privacy Settings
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

      {/* FlatList */}
      <FlatList
        data={privacyOptions}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
      />
      </SafeAreaView>
  );
};

export default PrivacySettingsScreen;
