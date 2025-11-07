// import React, { useState } from "react";
// import {
//   SafeAreaView,
//   Text,
//   TextInput,
//   View,
//   FlatList,
//   TouchableOpacity,
// } from "react-native";
// import { fontFamily, hp, wp } from "../../utils/helpers";
// import { BlackSearchIcon, Image1, Image2, Image3, Image4, Image5, image5, Image6, image_5 } from "../../assets";
// import { useNavigation } from "@react-navigation/native";


// const ChatsMessageScreen = () => {
//   const navigation = useNavigation();
//   const [searchQuery, setSearchQuery] = useState("");

//   // Chat data array
//  const chatData = [
//   {
//     id: "1",
//     name: "Rishikesh Shah",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "1h ago",
//     online: false,
//     avatar: Image1,   // 👈 SVG component
//   },
//   {
//     id: "2",
//     name: "Ronit Kumar",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "Online",
//     online: true,
//     avatar: Image2, // 👈 બીજું svg component
//   },
//   {
//     id: "3",
//     name: "Priyal Mehta",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "2h ago",
//     online: false,
//     avatar: Image3,
//   },
//   {
//     id: "4",
//     name: "Rhitik Gajjar",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "2h ago",
//     online: false,
//     avatar: Image4,
//   },
//   {
//     id: "5",
//     name: "Meet Patel",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "Online",
//     online: true,
//     avatar: Image6,
//   },
//   {
//     id: "6",
//     name: "Niketan Sharma",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "3h ago",
//     online: false,
//     avatar: Image5,
//   },
//   {
//     id: "7",
//     name: "Priyal Mehta",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "2h ago",
//     online: false,
//     avatar: Image3,
//   },
//   {
//     id: "8",
//     name: "Rhitik Gajjar",
//     message: "Hi, I am busy, I’ll drop you a message aft..",
//     time: "2h ago",
//     online: false,
//     avatar: Image4,
//   },
// ];

//   const filteredChats = chatData.filter(item =>
//     item.name.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   const ChatItem = ({ name, message, time, online, avatar: Avatar }) => (
//       <TouchableOpacity
//       onPress={() =>
//         navigation.navigate("ChatDetailsScreen", {
//           name,
//           message,
//           time,
//           online,
//           avatar: Avatar,
//         })
//       }
//     >
//   <View
//     style={{
//       marginTop: hp(25),
//       marginHorizontal: wp(25),
//       flexDirection: "row",
//       alignItems: "center",
//     }}
//   >
//     {/* Avatar as SVG component */}
//     <Avatar width={wp(40)} height={hp(40)} />

//     {/* Right side */}

//     <View style={{ marginLeft: wp(25), flex: 1 }}>
//       <View style={{ flexDirection: "row" }}>
//         <Text
//           style={{
//             fontSize: 14,
//             color: "#000000",
//             fontWeight: "800",
//             fontFamily: fontFamily.semiBold,
//           }}
//         >
//           {name}
//         </Text>

//         <Text
//           style={{
//             fontSize: 8,
//             color: online ? "#0091FF" : "#A7A7A7",
//             fontWeight: "500",
//             fontFamily: fontFamily.medium,
//             marginTop: hp(6),
//             marginLeft: wp(8),
//           }}
//         >
//           {time}
//         </Text>
//       </View>

//       <Text
//         style={{
//           color: "#000000",
//           fontFamily: fontFamily.regular,
//           fontSize: 12,
//           fontWeight: "400",
//           lineHeight: 18,
//         }}
//         numberOfLines={1}
//       >
//         {message}
//       </Text>
//     </View>
//   </View>
//   </TouchableOpacity>
// );




//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Search bar */}
//       <View
//         style={{
//           width: wp(340),
//           height: hp(50),
//           borderRadius: 30,
//           borderWidth: 1,
//           borderColor: "#6b2f2f",
//           marginTop: hp(20),
//           marginHorizontal: wp(25),
//           flexDirection: "row",
//           alignItems: "center",
//           justifyContent: "space-between",
//           paddingHorizontal: 15,
//         }}
//       >
//         <TextInput
//           placeholder="Search Member"
//           placeholderTextColor={"#000000"}
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//           style={{
//             flex: 1,
//             color: "#000000",
//             fontFamily: fontFamily.regular,
//             fontSize: 14,
//           }}
//         />
//         <BlackSearchIcon />
//       </View>

//       {/* Chat list */}
//       <FlatList
//         data={filteredChats}
//         keyExtractor={item => item.id}
//         renderItem={({ item }) => (
//           <ChatItem
//             name={item.name}
//             message={item.message}
//             time={item.time}
//             online={item.online}
//               avatar={item.avatar} 
//           />
//         )}
//         showsVerticalScrollIndicator={false}
//       />
//     </SafeAreaView>
//   );
// };

// export default ChatsMessageScreen;
import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  TextInput,
  View,
  FlatList,
  TouchableOpacity,
  Image
} from "react-native";
import { fontFamily, hp, wp } from "../../utils/helpers";
import { BlackSearchIcon, Avatars } from "../../assets";
import { useNavigation } from "@react-navigation/native";

const chatData = [
{ id: "1", name: "Rishikesh Shah", message: "Hi, I am busy", time: "1h ago", online: false, avatar: "image2_image2" },
  { id: "2", name: "Ronit Kumar", message: "Hi, I am busy", time: "Online", online: true, avatar: "image3_image3" },
  { id: "3", name: "Priyal Mehta", message: "Hi, I am busy", time: "2h ago", online: false, avatar: "image_image1" },
  { id: "4", name: "Rhitik Gajjar", message: "Hi, I am busy", time: "2h ago", online: false, avatar: "image_image4" },
  { id: "5", name: "Meet Patel", message: "Hi, I am busy", time: "Online", online: true, avatar: "image_image5" },
  { id: "6", name: "Niketan Sharma", message: "Hi, I am busy", time: "3h ago", online: false, avatar: "image_image6" },
  { id: "7", name: "Priyal Mehta", message: "Hi, I am busy", time: "2h ago", online: false, avatar: "image_image1" },
  { id: "8", name: "Rhitik Gajjar", message: "Hi, I am busy", time: "2h ago", online: false, avatar: "image_image4" },
];

const ChatsMessageScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredChats = chatData.filter(item =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const ChatItem = ({ name, message, time, online, avatar }) => (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate("ChatDetailsScreen", {
          name,
          message,
          time,
          online,
          avatar, 
        })
      }
    >
      <View style={{ marginTop: hp(30), marginHorizontal: wp(25), flexDirection: "row", alignItems: "center" }}>
        <Image source={Avatars[avatar]} style={{ width: wp(40), height: hp(40), borderRadius: 20 }} />

        <View style={{ marginLeft: wp(25), flex: 1 }}>
          <View style={{ flexDirection: "row" }}>
            <Text style={{ fontSize: 14, color: "#000", fontWeight: "800", fontFamily: fontFamily.semiBold }}>
              {name}
            </Text>
            <Text style={{
              fontSize: 8,
              color: online ? "#0091FF" : "#A7A7A7",
              fontWeight: "500",
              fontFamily: fontFamily.medium,
              marginTop: hp(6),
              marginLeft: wp(8),
            }}>
              {time}
            </Text>
          </View>

          <Text style={{ color: "#000", fontFamily: fontFamily.regular, fontSize: 12, lineHeight: 18 }} numberOfLines={1}>
            {message}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{
        width: wp(340),
        height: hp(50),
        borderRadius: 30,
        borderWidth: 1,
        borderColor: "#6b2f2f",
        marginTop: hp(20),
        marginHorizontal: wp(25),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 15,
      }}>
        <TextInput
          placeholder="Search Member"
          placeholderTextColor="#000"
          value={searchQuery}
          onChangeText={setSearchQuery}
          style={{ flex: 1, color: "#000", fontFamily: fontFamily.regular, fontSize: 14 }}
        />
        <BlackSearchIcon />
      </View>

      <FlatList
        data={filteredChats}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ChatItem {...item} />}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default ChatsMessageScreen;
