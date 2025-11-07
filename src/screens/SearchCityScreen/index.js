import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  Text,
  FlatList,
} from "react-native";
import { Images } from "../../assets";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const SearchCityScreen = () => {
  const navigation = useNavigation();

  // Default city list (Gujarat)
  const defaultCities = [
    "Ahmedabad, Gujarat",
    "Surat, Gujarat",
    "Vadodara, Gujarat",
    "Rajkot, Gujarat",
    "Gandhinagar, Gujarat",
    "Mehsana, Gujarat ",
    "Patan Gujarat"
    
  ];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);

  // Only show cities when user types something
  const filteredCities =
    searchQuery.length > 0
      ? defaultCities.filter((city) =>
          city.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : [];

  const handleSelectCity = (city) => {
    setSelectedCity(city);
    navigation.navigate("Search", { city });
  };

  const renderCity = ({ item }) => (
    <TouchableOpacity
      onPress={() => handleSelectCity(item)}
      style={{
        width: "100%",
        height: hp(45),
        justifyContent: "center",
        marginHorizontal:wp(17),
        backgroundColor: selectedCity === item ? "#FBFBFB" : "#fff",
      }}
    >
      <Text
        style={{
          color: "#000000",
          fontSize: fontSize(14),
          fontFamily:fontFamily.poppins400,
        }}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header with search */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop:hp(15),
          marginHorizontal:wp(17)
        }}
      >
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginRight: wp(17)}}
        >
          <Image
            source={Images.back_icon}
            style={{
              width: hp(16),
              height: hp(16),
              resizeMode: "contain",
            }}
          />
        </TouchableOpacity>

        <View
          style={{
            flex: 1,
            height: hp(44),
            borderColor: "#BBBBBB",
            borderWidth: 1,
            borderRadius: 25,
            flexDirection: "row",
            alignItems: "center",
            paddingHorizontal: 15,
          }}
        >
          <TextInput
            style={{
              flex: 1,
              fontSize: fontSize(14),
              fontFamily:fontFamily.poppins400,
              color: "#000",
            }}
            placeholder="Enter Your City"
            placeholderTextColor="#000000"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Image
                source={Images.cross_icon}
                style={{ width: wp(15), height: hp(15), resizeMode: "contain" }}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View
        style={{
          height: 1,
          backgroundColor: "#EEEEEE",
          width: "100%",
          marginTop: 20,
        }}
      />

      {/* City list: show only when typing */}
      <FlatList
        data={filteredCities}
        keyExtractor={(item) => item}
        renderItem={renderCity}
        contentContainerStyle={{ marginTop: 10 }}
        keyboardShouldPersistTaps="handled"
      />
   </SafeAreaView> 
  );
};

export default SearchCityScreen;









// import React, { useState } from "react";
// import {
//   View,
//   TextInput,
//   SafeAreaView,
//   TouchableOpacity,
//   Image,
//   Text,
//   FlatList,
// } from "react-native";
// import { Images } from "../../assets";
// import { hp, wp } from "../../utils/helpers";
// import { useNavigation } from "@react-navigation/native";
// import { fontFamily } from "../../utils";

// const SearchCityScreen = ({ onCitySelect }) => {
//   const navigation = useNavigation();
//   const [selectedCity, setSelectedCity] = useState(null);

//   const cities = [
//     "Ahmedabad, Gujarat",
//     "Ahmedabad, Rajasthan",
//     "Ahmedabad, Delhi",
//     "Ahmedabad, Madhya Pradesh",
//   ];

//   const handleSelectCity = (city) => {
//     setSelectedCity(city);
//     if (onCitySelect) {
//       onCitySelect(city); // 👈 parent SearchScreen ને inform કરો
//     }
//   };

//   const renderCity = ({ item }) => (
//     <TouchableOpacity
//       onPress={() => handleSelectCity(item)}
//       style={{
//         width: "100%",
//         height: hp(45),
//         justifyContent: "center",
//         paddingHorizontal: hp(20),
//         backgroundColor: selectedCity === item ? "#FBFBFB" : "#fff",
//       }}
//     >
//       <Text
//         style={{
//           color: "#000000",
//           fontWeight: "700",
//           fontSize: 14,
//           fontFamily: fontFamily.regular,
//         }}
//       >
//         {item}
//       </Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Header with search */}
//       <View
//         style={{
//           flexDirection: "row",
//           alignItems: "center",
//           paddingHorizontal: hp(20),
//           paddingTop: hp(20),
//         }}
//       >
//         {/* Back arrow */}
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
//           <Image
//             source={Images.back_icon}
//             style={{
//               width: wp(16),
//               height: hp(16),
//               resizeMode: "contain",
//             }}
//           />
//         </TouchableOpacity>

//         {/* Search box */}
//         <View
//           style={{
//             flex: 1,
//             height: hp(44),
//             borderColor: "#BBBBBB",
//             borderWidth: 1,
//             borderRadius: 25,
//             flexDirection: "row",
//             alignItems: "center",
//             paddingHorizontal: 15,
//           }}
//         >
//           <TextInput
//             style={{
//               flex: 1,
//               fontSize: 14,
//               fontWeight: "400",
//               fontFamily: fontFamily.regular,
//               color: "#000",
//             }}
//             placeholder="Enter Your City"
//             placeholderTextColor="#000000"
//           />
//           <TouchableOpacity onPress={() => setSelectedCity(null)}>
//             <Image
//               source={Images.cross_icon}
//               style={{ width: wp(15), height: hp(15), resizeMode: "contain" }}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>

//       <View
//         style={{
//           height: 1,
//           backgroundColor: "#EEEEEE",
//           width: "100%",
//           marginTop: 20,
//         }}
//       />

//       {/* City list */}
//       <FlatList
//         data={cities}
//         keyExtractor={(item) => item}
//         renderItem={renderCity}
//         contentContainerStyle={{ marginTop: 10 }}
//       />
//     </SafeAreaView>
//   );
// };

// export default SearchCityScreen;



// import React, { useState } from "react";
// import {
//   View,
//   TextInput,
//   SafeAreaView,
//   TouchableOpacity,
//   Image,
//   Text,
//   FlatList,
// } from "react-native";
// import { Images } from "../../assets";
// import { hp, wp } from "../../utils/helpers";
// import { useNavigation } from "@react-navigation/native";
// import { fontFamily } from "../../utils";

// const SearchCityScreen = ({ onCitySelect }) => {
//   const navigation = useNavigation();
//   const [searchText, setSearchText] = useState("");
//   const [selectedCity, setSelectedCity] = useState(null);

//   // -------------------- Static Gujarat Cities --------------------
//   const allCities = [
//     "Ahmedabad, Gujarat",
//     "Surat, Gujarat",
//     "Vadodara, Gujarat",
//     "Rajkot, Gujarat",
//     "Gandhinagar, Gujarat",
//     "Bhavnagar, Gujarat",
//     "Jamnagar, Gujarat",
//     "Junagadh, Gujarat",
//     "Anand, Gujarat",
//     "Nadiad, Gujarat",
//     "Patan, Gujarat"
//   ];

//   // -------------------- Filtered cities --------------------
//   const filteredCities = allCities.filter((city) =>
//     city.toLowerCase().includes(searchText.toLowerCase())
//   );

//   const handleSelectCity = (city) => {
//     setSelectedCity(city);
//     if (onCitySelect) {
//       onCitySelect(city); // parent notify
//     }
//   };

//   const renderCity = ({ item }) => (
//     <TouchableOpacity
//       onPress={() => handleSelectCity(item)}
//       style={{
//         width: "100%",
//         height: hp(45),
//         justifyContent: "center",
//         paddingHorizontal: hp(20),
//         backgroundColor: selectedCity === item ? "#FBFBFB" : "#fff",
//       }}
//     >
//       <Text
//         style={{
//           color: "#000000",
//           fontWeight: "700",
//           fontSize: 14,
//           fontFamily: fontFamily.regular,
//         }}
//       >
//         {item}
//       </Text>
//     </TouchableOpacity>
//   );

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Header with search */}
//       <View
//         style={{
//           flexDirection: "row",
//           alignItems: "center",
//           paddingHorizontal: hp(20),
//           paddingTop: hp(20),
//         }}
//       >
//         <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginRight: 10 }}>
//           <Image
//             source={Images.back_icon}
//             style={{ width: wp(16), height: hp(16), resizeMode: "contain" }}
//           />
//         </TouchableOpacity>

//         <View
//           style={{
//             flex: 1,
//             height: hp(44),
//             borderColor: "#BBBBBB",
//             borderWidth: 1,
//             borderRadius: 25,
//             flexDirection: "row",
//             alignItems: "center",
//             paddingHorizontal: 15,
//           }}
//         >
//           <TextInput
//             style={{
//               flex: 1,
//               fontSize: 14,
//               fontWeight: "400",
//               fontFamily: fontFamily.regular,
//               color: "#000",
//             }}
//             placeholder="Enter City Name"
//             placeholderTextColor="#9F9F9F"
//             value={searchText}
//             onChangeText={(text) => setSearchText(text)}
//           />
//           {searchText.length > 0 && (
//             <TouchableOpacity onPress={() => setSearchText("")}>
//               <Image
//                 source={Images.cross_icon}
//                 style={{ width: wp(15), height: hp(15), resizeMode: "contain" }}
//               />
//             </TouchableOpacity>
//           )}
//         </View>
//       </View>

//       <View style={{ height: 1, backgroundColor: "#EEEEEE", width: "100%", marginTop: 20 }} />

//       {/* City list: only show if user types */}
//       {searchText.length > 0 && (
//         <FlatList
//           data={filteredCities}
//           keyExtractor={(item) => item}
//           renderItem={renderCity}
//           contentContainerStyle={{ marginTop: 10 }}
//         />
//       )}
//     </SafeAreaView>
//   );
// };

// export default SearchCityScreen;
