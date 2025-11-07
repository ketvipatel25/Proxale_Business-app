
import React from "react";
import { View, Text, SafeAreaView, Image, TouchableOpacity , ScrollView} from "react-native";
import { AudioIcon, CameraIcon, EllipsisThreeDotIcon, EmojiIcon, Image1, Images, ThreeDotIcon, VoiceAudioIcon } from "../../assets";
import { hp, wp } from "../../utils/helpers";
import { fontFamily } from "../../utils";
import { useNavigation, useRoute } from "@react-navigation/native";
import LinearGradient from "react-native-linear-gradient";
import MaskedView from "@react-native-masked-view/masked-view";
import { Avatars } from "../../assets";

const ChatDetailsScreen=()=>{
  const navigation = useNavigation();
  const route = useRoute();
  const { name, online, avatar } = route.params;
  return(
   <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
   <View
  style={{
    marginTop: hp(20),
    marginHorizontal: wp(25),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // 👈 Add this
  }}
>
  {/* Left side (Back + Avatar + Name + Status) */}
  <View style={{ flexDirection: "row", alignItems: "center" }}>
    <TouchableOpacity onPress={()=> navigation.goBack()}>
    <Image source={Images.back_icon} style={{ width: 16, height: 16 }} />
   </TouchableOpacity>
    <View style={{ flexDirection: "row", alignItems: "center", marginLeft: wp(10) }}>

       {/* Avatar */}
                  {Avatars[avatar] ? (
          <Image source={Avatars[avatar]} style={{ width: 40, height: 40, borderRadius: 20 }} />
        ) : null}


      <View style={{ marginLeft: wp(10) }}>
        <Text style={{ color: "#000000" }}>{name}</Text>
        <Text
          style={{
            color: "#0091FF",
            fontSize: 10,
            fontFamily: fontFamily.medium,
            fontWeight: "500",
          }}
        >
         { online}
        </Text>
      </View>
    </View>
  </View>

  {/* Right side (ellipsis icon) */}
   <TouchableOpacity>
  <ThreeDotIcon  width={4.18} height={16.55}  />
  </TouchableOpacity>
</View>
  {/* Scrollable messages */}
      <ScrollView
        style={{ flex: 1, marginTop: hp(20) }}
        contentContainerStyle={{ paddingBottom: hp(20) }}
        showsVerticalScrollIndicator={false}
      >
 <View
  style={{
    backgroundColor: "#EDF4FF",
    borderRadius: 20,
    marginHorizontal: wp(25),
    width: wp(184),
    height: hp(60),
    marginTop:hp(213),
    borderWidth: 1,
    borderColor: "#EDF4FF", 
    
  }}>
  <Text style={{
    fontFamily:fontFamily.regular,
    fontSize:14,
    fontWeight:"600",
    color:"#000000",
    marginTop:hp(12),
    marginLeft:wp(20)
  }}>Sure! Take your time</Text>
  <Text style={{
    color:"#000000",
    fontFamily:fontFamily.regular,
    fontSize:10,
    fontWeight:"400",
    lineHeight:20,
     marginLeft:wp(20)
  }}>08:15 am</Text>
 </View>
<View style={{
  width: wp(219),
  height: hp(277),
  borderColor: "#FBF4FF",
  borderWidth: 1,
  borderRadius: 20,
  marginTop: hp(25),
  alignSelf: "flex-end" ,
  marginHorizontal:wp(25)  
}}>

  <Image source={Images.chats_image} style={{width:wp(211), height:hp(211), borderRadius:10}}/>

  <Text style={{
    color:"#000000",
    fontSize:14,
    fontFamily:fontFamily.regular,
    fontWeight:"400",
    marginLeft:wp(15),
    marginTop:hp(10)
  }}>Here’s my new snap</Text>

  <Text style={{
    color:"#000000",
    fontSize:10,
    fontWeight:"400",
    marginLeft:wp(15),
    lineHeight:20
  }}>08:15 am</Text>
  
</View>

<View style={{
  width: wp(184),
  height: hp(66),
  backgroundColor: "#FBF4FF",
  borderRadius: 20,
  marginTop: hp(25),
  alignSelf: "flex-end" ,
  marginHorizontal:wp(25)  
}}>
   <Text style={{
    fontFamily:fontFamily.regular,
    fontSize:14,
    fontWeight:"600",
    color:"#000000",
    marginTop:hp(12),
    marginLeft:wp(20)
  }}>Sure! Take your time</Text>
  <Text style={{
    color:"#000000",
    fontFamily:fontFamily.regular,
    fontSize:10,
    fontWeight:"400",
    lineHeight:20,
     marginLeft:wp(20)
  }}>08:15 am</Text>
</View>


<View
  style={{
    width: wp(219),
    height: hp(55),
    backgroundColor: "#FBF4FF",
    borderRadius: 20,
    marginTop: hp(25),
    alignSelf: "flex-end",
    marginHorizontal: wp(25),
    justifyContent: "center", 
    paddingHorizontal: wp(20), 
  }}
>

  <TouchableOpacity>
  <AudioIcon />
  </TouchableOpacity>

  <View
    style={{
      width: wp(165),
      height: 2,
      borderRadius: 3,
      backgroundColor: "#E0E0E0", 
      marginLeft: wp(40), // 
      position: "absolute",
    }}
  />

   <LinearGradient
    colors={["#A44A90", "#2251B5", "#0F52BA"]} 
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={{
      width: wp(37), 
      height: 2,
      borderRadius: 3,
      marginLeft: wp(40),
      position: "absolute",
    }}
  />
</View>
<View
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginTop: hp(50),
    marginHorizontal: wp(25),
  }}
>
  {/* Left Side: Emoji + Text + Camera */}
  <View
    style={{
      flex: 1,
      height: hp(50),
      borderRadius: 25,
      borderWidth: 1,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: wp(15),
      marginRight: wp(10),
    }}
  >
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <EmojiIcon />
      <Text style={{ color: "#000000", marginLeft: wp(10) }}>Message</Text>
    </View>
    <CameraIcon />
  </View>

  {/* Voice icon with gradient color */}
  <MaskedView maskElement={<VoiceAudioIcon />}>
    <LinearGradient
      colors={["#A44A90", "#2251B5"]} // gradient color
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{ width: hp(18.2), height: hp(26)}}
    />
  </MaskedView>
</View>
</ScrollView>
   </SafeAreaView>
  )
}
export default ChatDetailsScreen;


// import React from "react";
// import {
//   View,
//   Text,
//   SafeAreaView,
//   Image,
//   TouchableOpacity,
//   ScrollView,
// } from "react-native";
// import {
//   AudioIcon,
//   CameraIcon,
//   EllipsisThreeDotIcon,
//   EmojiIcon,
//   Images,
//   VoiceAudioIcon,
// } from "../../assets";
// import { Avatars } from "../../assets"; // 👈 Import your avatar images
// import { hp, wp } from "../../utils/helpers";
// import { fontFamily } from "../../utils";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import LinearGradient from "react-native-linear-gradient";
// import MaskedView from "@react-native-masked-view/masked-view";

// const ChatDetailsScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { name, online, avatar } = route.params;

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Header: Back + Avatar + Name + Online */}
//       <View
//         style={{
//           marginTop: hp(20),
//           marginHorizontal: wp(25),
//           flexDirection: "row",
//           alignItems: "center",
//           justifyContent: "space-between",
//         }}
//       >
//         <View style={{ flexDirection: "row", alignItems: "center" }}>
//           <TouchableOpacity onPress={() => navigation.goBack()}>
//             <Image source={Images.back_icon} style={{ width: 16, height: 16 }} />
//           </TouchableOpacity>

//           <View style={{ flexDirection: "row", alignItems: "center", marginLeft: wp(10) }}>
//             {/* Avatar */}
//                   {Avatars[avatar] ? (
//           <Image source={Avatars[avatar]} style={{ width: 40, height: 40, borderRadius: 20 }} />
//         ) : null}


//             {/* Name + Online Status */}
//             <View style={{ marginLeft: wp(10) }}>
//               <Text style={{ color: "#000000", fontFamily: fontFamily.semiBold, fontSize: 14 }}>
//                 {name}
//               </Text>
//               <Text
//                 style={{
//                   color: online ? "#0091FF" : "#A7A7A7",
//                   fontSize: 10,
//                   fontFamily: fontFamily.medium,
//                   fontWeight: "500",
//                 }}
//               >
//                 {online ? "Online" : "Offline"}
//               </Text>
//             </View>
//           </View>
//         </View>

//         {/* Options */}
//         <TouchableOpacity>
//           <EllipsisThreeDotIcon width={4.18} height={16.55} />
//         </TouchableOpacity>
//       </View>

//       {/* Chat Messages */}
//       <ScrollView
//         style={{ flex: 1, marginTop: hp(100) }}
//         contentContainerStyle={{ paddingBottom: hp(20) }}
//         showsVerticalScrollIndicator={false}
//       >
//         {/* Text message bubble */}
//         <View
//           style={{
//             backgroundColor: "#EDF4FF",
//             borderRadius: 20,
//             marginHorizontal: wp(25),
//             width: wp(184),
//             height: hp(60),
//             marginTop: hp(20),
//             borderWidth: 1,
//             borderColor: "#EDF4FF",
//             paddingHorizontal: wp(10),
//             justifyContent: "center",
//           }}
//         >
//           <Text
//             style={{
//               fontFamily: fontFamily.regular,
//               fontSize: 14,
//               fontWeight: "600",
//               color: "#000000",
//             }}
//           >
//             Sure! Take your time
//           </Text>
//           <Text
//             style={{
//               color: "#000000",
//               fontFamily: fontFamily.regular,
//               fontSize: 10,
//               fontWeight: "400",
//               lineHeight: 20,
//             }}
//           >
//             08:15 am
//           </Text>
//         </View>

//         {/* Image message bubble */}
//         <View
//           style={{
//             width: wp(219),
//             height: hp(277),
//             borderColor: "#FBF4FF",
//             borderWidth: 1,
//             borderRadius: 20,
//             marginTop: hp(25),
//             alignSelf: "flex-end",
//             marginHorizontal: wp(25),
//           }}
//         >
//           <Image
//             source={Images.chats_image}
//             style={{ width: wp(211), height: hp(211), borderRadius: 10 }}
//           />
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: 14,
//               fontFamily: fontFamily.regular,
//               fontWeight: "400",
//               marginLeft: wp(15),
//               marginTop: hp(10),
//             }}
//           >
//             Here’s my new snap
//           </Text>
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: 10,
//               fontWeight: "400",
//               marginLeft: wp(15),
//               lineHeight: 20,
//             }}
//           >
//             08:15 am
//           </Text>
//         </View>

//         {/* Audio message bubble */}
//         <View
//           style={{
//             width: wp(219),
//             height: hp(55),
//             backgroundColor: "#FBF4FF",
//             borderRadius: 20,
//             marginTop: hp(25),
//             alignSelf: "flex-end",
//             marginHorizontal: wp(25),
//             justifyContent: "center",
//             paddingHorizontal: wp(20),
//           }}
//         >
//           <TouchableOpacity>
//             <AudioIcon />
//           </TouchableOpacity>

//           <View
//             style={{
//               width: wp(165),
//               height: 2,
//               borderRadius: 3,
//               backgroundColor: "#E0E0E0",
//               marginLeft: wp(40),
//               position: "absolute",
//             }}
//           />

//           <LinearGradient
//             colors={["#A44A90", "#2251B5", "#0F52BA"]}
//             start={{ x: 0, y: 0 }}
//             end={{ x: 1, y: 0 }}
//             style={{
//               width: wp(37),
//               height: 2,
//               borderRadius: 3,
//               marginLeft: wp(40),
//               position: "absolute",
//             }}
//           />
//         </View>

//         {/* Message input area */}
//         <View
//           style={{
//             flexDirection: "row",
//             alignItems: "center",
//             marginTop: hp(50),
//             marginHorizontal: wp(25),
//           }}
//         >
//           <View
//             style={{
//               flex: 1,
//               height: hp(50),
//               borderRadius: 25,
//               borderWidth: 1,
//               flexDirection: "row",
//               alignItems: "center",
//               justifyContent: "space-between",
//               paddingHorizontal: wp(15),
//               marginRight: wp(10),
//             }}
//           >
//             <View style={{ flexDirection: "row", alignItems: "center" }}>
//               <EmojiIcon />
//               <Text style={{ color: "#000000", marginLeft: wp(10) }}>Message</Text>
//             </View>
//             <CameraIcon />
//           </View>

//           <MaskedView maskElement={<VoiceAudioIcon />}>
//             <LinearGradient
//               colors={["#A44A90", "#2251B5"]}
//               start={{ x: 0, y: 0 }}
//               end={{ x: 1, y: 0 }}
//               style={{ width: hp(18.2), height: hp(26) }}
//             />
//           </MaskedView>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// export default ChatDetailsScreen;
