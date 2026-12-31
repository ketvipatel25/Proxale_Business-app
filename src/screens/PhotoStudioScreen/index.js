// // import React,{useState} from "react";
// // import { View , Text, SafeAreaView, TouchableOpacity, Image, FlatList} from "react-native";
// // import { Images, SelectedRightIcon } from "../../assets";
// // import { hp, wp } from "../../utils/helpers";
// // import { fontFamily } from "../../utils/helpers";
// // import { fontSize } from "../../utils/helpers";
// // import { useNavigation, useRoute ,} from "@react-navigation/native";
// // import { colors } from "../../utils/colors";

// // const options = [
// //   { id: "1", title: "Short By", icon: Images.tab_up_icon },
// //   { id: "2", title: "Ratings", icon: Images.tab_up_icon },
// //   { id: "3", title: "Proxale", icon: Images.tab_up_icon },
// // ];
// // const StudioCard = ({ studio }) => {
// //   const navigation = useNavigation();
// //     const [expanded, setExpanded] = useState(false); // 👈 icon toggle state
// //   return (
// //     <TouchableOpacity onPress={() => navigation.navigate("StarStudioScreen")}>
// //     <View
// //       style={{
// //         width: wp(340),
// //         height:hp(192),
// //         borderRadius: 20,
// //         borderColor: "#E3E3E3",
// //         borderWidth: 1,
// //         alignSelf: "center",
// //         marginTop: hp(20),
// //         paddingHorizontal: 15,
// //         paddingVertical: hp(2),
// //       }}
// //     >
// //       {/* Top row */}
// //       <View style={{ flexDirection: "row", alignItems: "center", marginTop: hp(25) , marginHorizontal:25, }}>
// //         <Image
// //           source={Images.studio_image}
// //           style={{ width: hp(55), height: hp(55), resizeMode: "cover", marginRight: wp(20) ,
// //             top:-12
// //           }}
// //         />
// //         <View>
// //           <View style={{ flexDirection: "row", alignItems: "center",
// //            }}>
// //             <Text
// //               style={{
// //                 color: "#000",
// //                 fontSize: fontSize(18),
// //                 fontFamily:fontFamily.poppins600,
// //                 marginRight: wp(8),
// //                 top:12,
// //                 textAlignVertical:'center',
// //                 includeFontPadding:false
// //               }}
// //             >
// //               {studio.name}
// //             </Text>
// //              {/* 👇 dynamic icon */}
// //             <Image
// //               source={studio.arrowIcon}
// //               style={{ width: hp(14.6), height: hp(14), resizeMode: "contain", 
// //                 top:13 
// //               }}
// //             />
// //           </View>
// //           <Text
// //             style={{
// //               color: "#868686",
// //               fontSize: fontSize(13),
// //               fontFamily:fontFamily.poppins500,
// //               // top:15
// //               top:17
// //             }}
// //           >
// //             {studio.city}
// //           </Text>

// //           <View
// //         style={{
// //           flexDirection: "row",
// //           alignItems: "center",
// //           marginTop:17
// //         }}
// //       >
// //         <View style={{ flexDirection: "row", 
// //            marginTop:15
// //           }
// //            }>
// //           <Text
// //             style={{
// //               color: "#000",
// //               fontSize: fontSize(13),
// //               fontFamily:fontFamily.poppins600,
// //               marginRight: 4,
// //             }}
// //           >
// //             {studio.followers}
// //           </Text>
// //           <Text
// //             style={{
// //               color: "#868686",
// //                fontSize: fontSize(13),
// //                fontFamily:fontFamily.poppins500
// //             }}
// //           >
// //             Followers
// //           </Text>
// //         </View>

// //         <View
// //           style={{
// //             width: 1,
// //             height: hp(12),
// //             backgroundColor: "#E0E0E0",
// //             marginHorizontal: 20,
// //             // top:17
// //             top:8
// //           }}
// //         />

// //         <View style={{ flexDirection: "row", alignItems: "center", marginTop:17 }}>
// //           <Image
// //             source={Images.purple_icon}
// //             style={{ width: hp(14), height: hp(14), resizeMode: "contain", marginHorizontal:8 }}
// //           />
// //           <Text
// //             style={{
// //               color: "#000",
// //               fontSize:fontSize(13),
// //               fontFamily:fontFamily.poppins500,
// //               textAlignVertical:"center",
// //               includeFontPadding:false
// //             }}
// //           >
// //             {studio.rating}
// //           </Text>
// //         </View>
// //       </View>
// //         </View>
// //       </View>
// //   {/* Divider */}
// //       <View
     
// //           style={{
// //             height: 1,
// //             backgroundColor: "#E0E0E0",
// //             // marginVertical: hp(13),
// //             marginHorizontal: wp(25),
// //             marginTop:hp(20)
// //           }}
// //         />


// //       {/* View Services */}
// //       <TouchableOpacity
// //         onPress={() => setExpanded((prev) => !prev)} // 👈 toggle expand
// //         style={{
// //           flexDirection: "row",
// //           alignItems: "center",
// //           justifyContent: "space-between",
// //           marginLeft: wp(25),
// //           marginTop:hp(17)
// //           // marginTop:hp(1)
// //         }}
// //       >
// //         <Text
// //           style={{
// //             color: "#000",
// //             fontFamily: fontFamily.regular,
// //             fontSize: 14,
// //             fontWeight: "400",
// //             marginRight: wp(2),
// //           }}
// //         >
// //           View Services
// //         </Text>
// //         <Image
// //           source={Images.icon_tab}
// //           style={{
// //             width: wp(6.88),
// //             height: hp(12),
// //             resizeMode: "cover",
// //             marginRight:20,
// //             transform: [{ rotate: expanded ? "180deg" : "0deg" }], // 👈 rotate on click
// //           }}
// //         />
// //       </TouchableOpacity>
// //     </View>
// //     </TouchableOpacity>
// //   );
// // };

// // const studios = [
// //   { id: "1", name: "Star Studio", city: "Ahmedabad, Gujarat", followers: "2.5M", rating: "4.5",arrowIcon: Images.white_right_icon },
// //   { id: "2", name: "Moonlight Studio", city: "Ahmedabad, Gujarat", followers: "2.5M", rating: "4.5",arrowIcon: Images.white_right_icon },
// //   { id: "3", name: "Decent Studio", city: "Ahmedabad, Gujarat", followers: "2.5M", rating: "4.5",arrowIcon: Images.blue_icon },
// // ];


// // const OptionItem = ({ title, icon }) => {
// //   const [rotated, setRotated] = useState(false); // 👈 toggle state for rotation

// //   return (
// //     <TouchableOpacity
// //       onPress={() => setRotated((prev) => !prev)} // 👈 toggle on click
// //       style={{
// //         width: wp(140),
// //         height: hp(33),
// //         borderRadius: 10,
// //         borderColor: "#E0E0E0",
// //         borderWidth: 1,
// //         flexDirection: "row",
// //         justifyContent: "space-between",
// //         alignItems: "center",
// //         paddingHorizontal: 12,
// //         marginRight: 12,
// //       }}
// //     >
// //       <Text
// //         style={{
// //           fontFamily: fontFamily.semibold,
// //           fontSize: 14,
// //           color: "#000000",
// //           fontWeight: "600",
// //         }}
// //       >
// //         {title}
// //       </Text>

// //       <Image
// //         source={icon}
// //         style={{
// //           width: wp(8),
// //           height: 10.46,
// //           resizeMode: "contain",
// //           transform: [{ rotate: rotated ? "90deg" : "0deg" }], // 👈 rotate 90°
// //         }}
// //       />
// //     </TouchableOpacity>
// //   );
// // };
 
// // const PhotoStudioScreen = () =>{
// //   const navigation = useNavigation();
// //  const route = useRoute();
// //   const { city } = route.params || {};  // ✅ city receive

// //   return(
// //           <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
              
         
// //           <View 
// //           style={{ 
// //             flexDirection: "row", 
// //             alignItems: "center", 
// //             justifyContent: "space-between", 
// //             marginLeft: wp(25), 
// //             marginRight: wp(27), 
// //             marginTop:hp(13)
// //           }}
// //         >
// //           {/* Left group: back + texts */}
// //           <View style={{ flexDirection: "row", alignItems: "center" }}>
// //             <TouchableOpacity onPress={() => navigation.goBack()}>
// //               <Image 
// //                 source={Images.back_icon} 
// //                 style={{ width: 16, height: 16, resizeMode: "cover", marginRight: 20 }}
// //               />
// //             </TouchableOpacity>

// //             <View>
// //               <Text style={{ color:colors.pureBlack, fontSize: 16, fontWeight: "700", fontFamily: fontFamily.regular }}>
// //                 Photo Studios
// //               </Text>
// //               <Text style={{ fontSize: 13, fontWeight: "400", color:colors.pureBlack }}>
// //                 {city ? city : "No City Selected"}
// //               </Text>
// //             </View>
// //           </View>

// //           {/* Right side: edit icon */}
// //           <TouchableOpacity>
// //             <Image 
// //               source={Images.edit_icon} 
// //               style={{ width: hp(14.35), height:hp(14.35), resizeMode: "contain" }}
// //             />
// //           </TouchableOpacity>
// //         </View>
// //           {/* Full width divider */}
// //              <View
// //                   style={{
// //                     height: 1,
// //                       backgroundColor: "#EEEEEE",
// //                       width: "100%",
// //                        marginTop: 20,
// //                       }}>
// //             </View>
// //            <View style={{ marginTop: 15 ,}}>
// //               <FlatList
// //                 data={options}
// //                 horizontal
// //                 showsHorizontalScrollIndicator={false}
// //                 keyExtractor={(item) => item.id}
// //                 renderItem={({ item }) => <OptionItem title={item.title} icon={item.icon} />}
// //                 contentContainerStyle={{ paddingHorizontal: wp(27) ,}} // <-- add left & right padding
// //               />
// //             </View>

// //             <FlatList
// //           data={studios}                // your array of studios
// //           keyExtractor={(item) => item.id}
// //           renderItem={({ item }) => <StudioCard studio={item} />}
// //           showsVerticalScrollIndicator={false}
// //           contentContainerStyle={{ paddingBottom: hp(120) }}
// //         />
// //           </SafeAreaView>
// //   )
// // }
// // export default PhotoStudioScreen;


// // import React,{useState} from "react";
// // import { Image, Text, View ,FlatList,TouchableOpacity} from "react-native";
// // import { Images, PurpleIcon } from "../../assets";
// // import { fontSize, hp, wp } from "../../utils/helpers";
// // import { fontFamily } from "../../utils";
// // import { useNavigation, useRoute } from "@react-navigation/native";
// // import { colors } from "../../utils/colors";
// // import { SafeAreaView } from "react-native-safe-area-context";
// // const PhotoStudioScreen=()=>{
// //   const navigation = useNavigation();
// //   const route = useRoute();
// //   const { city } = route.params || {}; 

// //   const options = [
// //   { id: "1", title: "Short By", icon: Images.tab_up_icon },
// //   { id: "2", title: "Ratings", icon: Images.tab_up_icon },
// //   { id: "3", title: "Proxale", icon: Images.tab_up_icon },
// // ];
// //   const OptionItem = ({ title, icon }) => {
// //  const [rotated, setRotated] = useState(false); 
// //   return (

// //     <TouchableOpacity
// //       onPress={() => setRotated((prev) => !prev)} 
// //       style={{
// //         width: wp(140),
// //         height: hp(33),
// //         borderRadius: 10,
// //         borderColor: "#E0E0E0",
// //         borderWidth: 1,
// //         flexDirection: "row",
// //         justifyContent: "space-between",
// //         alignItems: "center",
// //         paddingHorizontal: 12,
// //         marginRight: 12,
// //       }}
// //     >
// //       <Text
// //         style={{
// //           fontFamily: fontFamily.semibold,
// //           fontSize: 14,
// //           color: "#000000",
// //           fontWeight: "600",
// //         }}
// //       >
// //         {title}
// //       </Text>

// //       <Image
// //         source={icon}
// //         style={{
// //           width: wp(8),
// //           height: 10.46,
// //           resizeMode: "contain",
// //           transform: [{ rotate: rotated ? "90deg" : "0deg" }], // 👈 rotate 90°
// //         }}
// //       />
// //     </TouchableOpacity>
// //   );
// //   };
// //   return(

// //     <SafeAreaView style={{flex:1, backgroundColor:colors}}> 

// //    <View
// //     style={{
// //     flexDirection: "row",
// //     alignItems: "center",
// //     marginTop: hp(15),
// //     marginHorizontal: wp(17),
// //   }}
// // >
// //   {/* 🔙 Back icon */}
// //   <TouchableOpacity onPress={() => navigation.goBack()}>
// //     <Image
// //       source={Images.back_icon}
// //       style={{ width: 14, height: 14, resizeMode: "contain" }}
// //     />
// //   </TouchableOpacity>

// //   <View style={{ flex: 1, marginLeft: wp(19) }}>
// //     <Text
// //       style={{
// //         color: "#000000",
// //         fontWeight: "700",
// //         fontSize: fontSize(16),
// //       }}
// //     >
// //       Photo Studios
// //     </Text>

// //     <Text
// //       style={{
// //         fontSize: fontSize(13),
// //         fontWeight: "400",
// //         color: "#8C8C8C",
// //         marginTop: hp(2),
// //       }}
// //     >
// //       {city ? city : "No City Selected"}
// //     </Text>
// //   </View>

// //   <Image
// //     source={Images.edit_icon}
// //     style={{
// //       width: hp(14.35),
// //       height: hp(14.35),
// //       resizeMode: "contain",
// //     }}
// //   />
// // </View>

// //     <View style={{
// //       width:'100%',
// //       borderWidth:1,
// //       borderColor:"#EEEEEE",
// //       marginTop:hp(15)
// //     }}/>

// //    <View style={{ marginTop: 15 ,}}>
// //               <FlatList
// //                 data={options}
// //                  horizontal
// //                showsHorizontalScrollIndicator={false}
// //                  keyExtractor={(item) => item.id}
// //                  renderItem={({ item }) => <OptionItem title={item.title} icon={item.icon} />}
// //                  contentContainerStyle={{ paddingHorizontal: wp(17) ,}} // <-- add left & right padding
// //          /> 
// //             </View>

// //   <TouchableOpacity onPress={()=>navigation.navigate("StarStudioScreen")}>
// //   <View style={{
// //   borderRadius: 25,
// //   // width: wp(340),
// //   height: hp(192),
// //   borderWidth: 1,
// //   borderColor: "#E3E3E3",
// //   marginHorizontal: wp(17),
// //   marginTop: hp(15),
// //   // backgroundColor:'red'
// // }}>
// //   <View style={{
// //     marginTop: hp(30),
// //     marginHorizontal: wp(25),
// //     flexDirection: "row",
// //     alignItems: "center",
// //     // backgroundColor:'red'
// //   }}>

// //     <Image source={Images.studio_image} style={{ width: hp(55), height: hp(55),  resizeMode:'contain'}} />

// //     {/* Right Side Texts (column wise) */}
// //     <View style={{ marginLeft: wp(16) }}>

// //       <View style={{flexDirection:"row", alignItems:'center'}}>

// //       <Text style={{ color: "#000", fontSize: fontSize(17), fontWeight: "700", }}>Star Studio</Text>

// //       <Image source={Images.white_right_icon} style={{width:14.67, height:14, resizeMode:'contain', left:wp(10)}}/>
// //     </View>

// //       <Text style={{ color: "#868686", fontSize: fontSize(12), fontWeight: "400", marginTop: hp(3) }}> {city ? city : "No City Selected"}</Text>
// //         <View style={{
// //         flexDirection:'row',
// //         alignItems:'center',
// //         top:hp(16)
// //       }}>
// //         <Text style={{
// //           color:'#000000',
// //           fontSize:fontSize(13),
// //           fontWeight:"700",
// //         }}>2.5M</Text>

// //           <Text style={{
// //           color:'#868686',
// //           fontSize:fontSize(13),
// //           fontWeight:"700",
// //         }}> Followers</Text>
// //          <View
// //           style={{
// //             width: 1,
// //             height: hp(12),
// //             backgroundColor: "#E3E3E3",
// //             marginHorizontal: 18,
// //           }}/>
         
// //        <PurpleIcon/>
// //         <Text style={{
// //             color:'#000000',
// //           fontSize:fontSize(13),
// //           fontWeight:"700",
// //           marginHorizontal:wp(13)
// //         }}>4.5</Text>
// //       </View>
// //     </View>
// //   </View>
// //    <View style={{
// //         // width:"100%",
// //         marginHorizontal:wp(25),
// //         borderWidth:1,
// //         borderColor:"#E3E3E3",
// //         marginTop:hp(45)
// //       }}
// //       />
// //  <View
// //   style={{
// //     marginHorizontal: wp(25),
// //     marginTop: hp(17),
// //     flexDirection: "row",
// //     alignItems: "center",
// //     justifyContent: "space-between",
// //     height: hp(17),
// //   }}
// // >
// //   <Text
// //     style={{
// //       color: "#000000",
// //       fontSize: fontSize(14),
// //       fontWeight: "500",
// //       includeFontPadding: false,  // removes Android default padding
// //       textAlignVertical: "center", // ensures vertical center text
// //     }}
// //   >
// //     View Services
// //   </Text>

// //   <Image
// //     source={Images.icon_tab}
// //     style={{
// //       width: wp(6.88),
// //       height: hp(14),
// //       resizeMode: "contain",
// //     }}
// //   />
// // </View>
// // </View>
// // </TouchableOpacity>

// // </SafeAreaView>
// //   )
// // }
// // export default PhotoStudioScreen;




// import React, { useState } from "react";
// import {
//   Image,
//   Text,
//   View,
//   FlatList,
//   TouchableOpacity,
//   Modal,
// } from "react-native";
// import { Images, PurpleIcon, ShareProfileIcon } from "../../assets";
// import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import { SafeAreaView } from "react-native-safe-area-context";

// const PhotoStudioScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { city } = route.params || {};
  // const [modalVisible, setModalVisible] = useState(false);


//   // ✅ Dummy Studio Data
//   const studios = [
//     {
//       id: "1",
//       name: "Star Studio",
//       followers: "2.5M",
//       rating: "4.5",
//       city: city || "Ahmedabad",
//       image: Images.studio_image,
//     },
//     {
//       id: "2",
//       name: "Pixel Arts Studio",
//       followers: "1.8M",
//       rating: "4.7",
//       city: city || "Surat",
//       image: Images.studio_image,
//     },
//     {
//       id: "3",
//       name: "CineShot Studio",
//       followers: "3.2M",
//       rating: "4.9",
//       city: city || "Rajkot",
//       image: Images.studio_image,
//     },
//   ];

//   // ✅ Option Buttons (already in your code)
//   const options = [
//     { id: "1", title: "Short By", icon: Images.tab_up_icon },
//     { id: "2", title: "Ratings", icon: Images.tab_up_icon },
//     { id: "3", title: "Proxale", icon: Images.tab_up_icon },
//   ];

//   // Option Button Component
//   const OptionItem = ({ title, icon }) => {
//     const [rotated, setRotated] = useState(false);
//     return (
//       <TouchableOpacity
//         onPress={() => setRotated((prev) => !prev)}
//         style={{
//           width: wp(140),
//           height: hp(33),
//           borderRadius: 10,
//           borderColor: "#E0E0E0",
//           borderWidth: 1,
//           flexDirection: "row",
//           justifyContent: "space-between",
//           alignItems: "center",
//           paddingHorizontal: 12,
//           marginRight: 12,
//         }}
//       >
//         <Text
//           style={{
//             fontSize: 14,
//             color: "#000000",
//             fontFamily:fontFamily.poppins400
//           }}
//         >
//           {title}
//         </Text>

//         <Image
//           source={icon}
//           style={{
//             width: wp(8),
//             height: 10.46,
//             resizeMode: "contain",
//             transform: [{ rotate: rotated ? "90deg" : "0deg" }],
//           }}
//         />
//       </TouchableOpacity>
//     );
//   };

//     // <TouchableOpacity
//     //   activeOpacity={0.8}
//     //   onPress={() => navigation.navigate("StarStudioScreen")}
//     //   style={{
//     //     borderRadius: 25,
//     //     borderWidth: 1,
//     //     borderColor: "#E3E3E3",
//     //     marginHorizontal: wp(17),
//     //     marginTop: hp(15),
//     //     height: hp(192),
//     //   }}
//     // >
     
//     // </TouchableOpacity>
  

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//     <View style={{
//      flexDirection: "row",
//     alignItems: "flex-start", // align top edge instead of vertical center
//     marginTop: hp(15),
//     marginHorizontal: wp(17),
//   }}
// >
//   {/* Back Icon */}
//   <TouchableOpacity
//     onPress={() => navigation.goBack()}
//     style={{
//       padding: 5, // gives a little tap area
//       marginTop: hp(4), // adjust this slightly to align perfectly with text
//     }}
//   >
//     <Image
//       source={Images.back_icon}
//       style={{ width: 14, height: 14, resizeMode: "contain" }}
//     />
//   </TouchableOpacity>

//   {/* Title + City */}
//   <View style={{ flex: 1, marginLeft: wp(19) }}>
//     <Text
//       style={{
//         color: "#000000",
//         fontFamily: fontFamily.poppins500,
//         fontSize: fontSize(16),
//       }}
//     >
//       Photo Studios
//     </Text>
//     <Text
//       style={{
//         fontSize: fontSize(13),
//         fontFamily: fontFamily.poppins400,
//         color: "#8C8C8C",
//         marginTop: hp(2), // add spacing between title and city
//       }}
//     >
//       {city ? city : "No City Selected"}
//     </Text>
//   </View>

//   <TouchableOpacity onPress={() => setModalVisible(true)}>
//     <Image
//       source={Images.edit_icon}
//       style={{
//         width: hp(14.35),
//         height: hp(14.35),
//         resizeMode: "contain",
//       }}
//     />
//   </TouchableOpacity>
//   {/* Edit Modal */}
//   <Modal
//   transparent={true}
//   animationType="fade"
//   visible={modalVisible}
//   onRequestClose={() => setModalVisible(false)}
// >
//   <View
//     style={{
//       flex: 1,
//       backgroundColor: "rgba(0,0,0,0.4)", // dark overlay
//       justifyContent: "center",
//       alignItems: "center",
//     }}
//   >
//     {/* White Box Container */}
//     <View
//       style={{
//         width: wp(375),
//         height: hp(201),
//         backgroundColor: "#fff",
//         // borderRadius: 20,
//         borderTopRightRadius:20,
//         borderTopLeftRadius:20,
//         paddingVertical: hp(20),
//       }}
//     >
//       <View style={{ flexDirection: "row", 
//         marginTop: hp(32), 
//         marginHorizontal: wp(24)
//           }}>
//         <View style={{
//               width:25,
//               // backgroundColor:"pink",
//               alignItems:"center"
//             }}>
//         <ShareProfileIcon style={{ marginTop: 7,}} />
//         </View>
//         <View style={{ flexDirection: "column",
//             marginLeft: wp(21)
//             }}>
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: fontSize(16),
//               fontFamily:fontFamily.poppins400
              
//             }}
//           >
//             Short by Popular
//           </Text>
      
//           <Text
//             style={{
//               color: "#C1C1C1",
//               fontSize: fontSize(12),
//               fontFamily:fontFamily.poppins400
//               // marginTop: hp(6),
//             }}
//           >
//             Share on different social media
//           </Text>
//         </View>
//       </View>

//       <View style={{ flexDirection: "row", 
//         marginTop: hp(26), 
//         marginHorizontal: wp(24)
//           }}>
//         <View style={{
//               width:25,
//               // backgroundColor:"pink",
//               alignItems:"center"
//             }}>
//         <ShareProfileIcon style={{ marginTop: 7,}} />
//         </View>
//         <View style={{ flexDirection: "column",
//             marginLeft: wp(21)
//             }}>
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: fontSize(16),
//               fontFamily:fontFamily.poppins400
              
//             }}
//           >
//             Short by Recents
//           </Text>
      
//           <Text
//             style={{
//               color: "#C1C1C1",
//               fontSize: fontSize(12),
//               fontFamily:fontFamily.poppins400
//               // marginTop: hp(6),
//             }}
//           >
//             Share on different social media
//           </Text>
//         </View>
//       </View>
//       </View>
//   </View>
// </Modal>


//       </View>

//       <View
//         style={{
//           width: "100%",
//           borderWidth: 1,
//           borderColor: "#EEEEEE",
//           marginTop: hp(15),
//         }}
//       />

//       {/* Option Buttons */}
//       <View style={{ marginTop: 15 }}>
//         <FlatList
//           data={options}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <OptionItem title={item.title} icon={item.icon} />
//           )}
//           contentContainerStyle={{ paddingHorizontal: wp(17) }}
//         />
//       {/* </View>
//    <View style={{
//        borderRadius: 25,
//         borderWidth: 1,
//         borderColor: "#E3E3E3",
//         marginHorizontal: wp(17),
//         marginTop: hp(15),
//         height: hp(192),
//     }}>

//       <View style={{
//         marginTop:hp(25),
//         marginHorizontal:wp(25),
//         flexDirection:"row",
//         alignItems:"center",
//         backgroundColor:'red'
//       }}>
//         <Image source={Images.studio_image} style={{width:55, height:55}}/>
        
//         <View style={{
//           marginLeft:wp(16),
//           flexDirection:"row",
//           alignItems:"center"
//         }}>
//           <Text style={{
//             color:"#000000",
//             fontSize:fontSize(18),
//             fontFamily:fontFamily.poppins600,

//           }}>Star Studio</Text>

//           <Image source={Images.white_right_icon} style={{width:wp(14), height:hp(14),marginLeft:wp(10)}}/>
//         </View>
//       </View>
//       <View>
//             <Text style={{
//             color:"#000000",
//             fontSize:fontSize(18),
//             fontFamily:fontFamily.poppins600,

//           }}>Star Studio</Text>
//           </View> */}


// <TouchableOpacity
//   activeOpacity={0.8}
//   onPress={() => navigation.navigate("StarStudioScreen")} // 👉 your navigation or action here
// >
//   <View
//     style={{
//       borderRadius: 25,
//       borderWidth: 1,
//       borderColor: "#E3E3E3",
//       marginHorizontal: wp(17),
//       marginTop: hp(15),
//       height: hp(192),
//       backgroundColor: "#fff",
//     }}
//   >
//     {/* Top Row - Studio info */}
//     <View
//       style={{
//         flexDirection: "row",
//         alignItems: "center",
//         marginHorizontal: wp(25),
//         marginTop: hp(25),
//       }}
//     >
//       <Image
//         source={Images.studio_image}
//         style={{ width: 55, height: 55 }}
//       />

//       <View
//         style={{
//           marginLeft: wp(16),
//           justifyContent: "center",
//         }}
//       >
//         <Text
//           style={{
//             color: "#000000",
//             fontSize: fontSize(18),
//             fontFamily: fontFamily.poppins600,
//           }}
//         >
//           Star Studio
//         </Text>

//         <Text
//           style={{
//             color: "#868686",
//             fontSize: fontSize(12),
//             fontFamily: fontFamily.poppins500,
//             marginTop: hp(4),
//           }}
//         >
//           {city ? city : "No City Selected"}
//         </Text>
//       </View>
//     </View>

//     {/* Followers + Rating Row */}
//     <View
//       style={{
//         marginLeft: wp(96),
//         flexDirection: "row",
//         alignItems: "center",
//         marginTop: hp(10),
//       }}
//     >
//       <Text
//         style={{
//           color: "#000000",
//           fontSize: fontSize(14),
//           fontFamily: fontFamily.poppins600,
//         }}
//       >
//         2.5M
//       </Text>
//       <Text
//         style={{
//           color: "#868686",
//           fontSize: fontSize(14),
//           fontFamily: fontFamily.poppins600,
//           marginLeft: wp(5),
//         }}
//       >
//         Followers
//       </Text>

//       <View
//         style={{
//           width: 1,
//           height: hp(12),
//           backgroundColor: "#E0E0E0",
//           marginHorizontal: wp(25),
//         }}
//       />

//       <PurpleIcon width={17} height={17} />

//       <Text
//         style={{
//           color: "#000000",
//           fontSize: fontSize(14),
//           fontFamily: fontFamily.poppins600,
//           marginLeft: wp(10),
//         }}
//       >
//         4.5
//       </Text>
//     </View>

//     {/* Bottom Line */}
//     <View
//       style={{
//         height: 1,
//         backgroundColor: "#E3E3E3",
//         marginHorizontal: wp(24),
//         marginTop: hp(15),
//       }}
//     />

//     {/* Bottom Button */}
//     <View
//       style={{
//         marginHorizontal: wp(25),
//         marginTop: hp(17),
//       }}
//     >
//       <Text
//         style={{
//           color: "#000000",
//           fontSize: fontSize(15),
//           fontFamily: fontFamily.poppins400,
//         }}
//       >
//         View Services
//       </Text>
//     </View>
//   </View>
// </TouchableOpacity>
// </View>
//     </SafeAreaView>
//   );
// };

// export default PhotoStudioScreen;










import React,{useState} from "react";
import { View , Text, TouchableOpacity, Image, FlatList, Modal} from "react-native";
import { Images, SelectedRightIcon, ShareProfileIcon } from "../../assets";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import { useNavigation, useRoute ,} from "@react-navigation/native";
import { colors } from "../../utils/colors";
import { SafeAreaView } from "react-native-safe-area-context";

const options = [
  { id: "1", title: "Short By", icon: Images.tab_up_icon },
  { id: "2", title: "Ratings", icon: Images.tab_up_icon },
  { id: "3", title: "Proxale", icon: Images.tab_up_icon },
];
const StudioCard = ({ studio }) => {
  const navigation = useNavigation();
    const [expanded, setExpanded] = useState(false); // 👈 icon toggle state
  
  return (
    <TouchableOpacity onPress={() => navigation.navigate("StarStudioScreen")}>
    <View
      style={{
        width: wp(340),
        height:hp(192),
        borderRadius: 20,
        borderColor: "#E3E3E3",
        borderWidth: 1,
        alignSelf: "center",
        marginTop: hp(20),
        paddingHorizontal: 10,
        paddingVertical: hp(2),

      }}
    >
      {/* Top row */}
      <View style={{ flexDirection: "row", alignItems: "center", marginTop: hp(25) , marginHorizontal:25,
        // backgroundColor:"red"
       }}>
        <Image
          source={Images.studio_image}
          style={{ width: 55, height: 55, resizeMode: "cover", marginRight: wp(20) ,
            top:-12
          }}
        />
        <View>
          <View style={{ flexDirection: "row", alignItems: "center",
           }}>
            <Text
              style={{
                color: "#000",
                fontSize: fontSize(18),
                 textAlignVertical:"center",
              includeFontPadding:false,
                fontFamily: fontFamily.poppins600,
                marginRight: wp(8),
                top:12
              }}
            >
              {studio.name}
            </Text>
             {/* 👇 dynamic icon */}
            <Image
              source={studio.arrowIcon}
              style={{ width: hp(14), height: hp(14), resizeMode: "contain", 
                top:13 
              }}
            />
          </View>
          <Text
            style={{
              color: "#868686",
              fontSize: fontSize(13),
              
              fontFamily: fontFamily.poppins400,
              // top:15
              top:18
            }}
          >
           {studio.city ? studio.city : "No City Selected"}

          </Text>

          <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginTop:10
        }}
      >
        <View style={{ flexDirection: "row", 
           marginTop:17
          }
           }>
          <Text
            style={{
              color: "#000",
              fontSize: fontSize(14),
              fontFamily:fontFamily.poppins600,
              marginRight: 4,
            }}
          >
            {studio.followers}
          </Text>
          <Text
            style={{
              color: "#868686",
               fontSize: fontSize(14),
              fontFamily:fontFamily.poppins500,
            }}
          >
            Followers
          </Text>
        </View>

        <View
          style={{
            width: 1,
            height: hp(12),
            backgroundColor: "#E0E0E0",
            marginHorizontal: wp(18),
            // top:17
            top:10
          }}
        />

        <View style={{ flexDirection: "row", alignItems: "center", marginTop:17 }}>
          <Image
            source={Images.purple_icon}
            style={{ width: hp(15), height:hp(15), resizeMode: "contain", marginHorizontal:9 }}
          />
          <Text
            style={{
              color: "#000",
              fontSize: fontSize(14),
              fontFamily:fontFamily.poppins600,
              textAlignVertical:"center",
              includeFontPadding:false
            }}
          >
            {studio.rating}
          </Text>
        </View>
      </View>


        </View>
        
        
      </View>

      
      {/* Divider */}
      {/* <View
     
          style={{
            height: 1,
               backgroundColor: "#E3E3E3",
            // marginVertical: hp(13),
            marginHorizontal: wp(25),
            // marginTop:hp(15)
          }}
        />


      <TouchableOpacity
        onPress={() => setExpanded((prev) => !prev)} // 👈 toggle expand
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginLeft: wp(25),
          marginTop:hp(10)
          // marginTop:hp(1)
        }}
      >
        <Text
          style={{
            color: "#000",
            fontFamily: fontFamily.regular,
            fontSize: 14,
            fontWeight: "400",
            marginRight: wp(2),
          }}
        >
          View Services
        </Text>
        <Image
          source={Images.icon_tab}
          style={{
            width: wp(6.88),
            height: hp(12),
            resizeMode: "cover",
            marginRight:20,
            transform: [{ rotate: expanded ? "180deg" : "0deg" }], // 👈 rotate on click
          }}
        />
      </TouchableOpacity> */}

        <View
      style={{
       height: 1,
         backgroundColor: "#E3E3E3",
         marginHorizontal: wp(24),
         marginTop: hp(15),
     }}
    />

     {/* Bottom Button */}
     <View
       style={{
       marginHorizontal: wp(25),
        marginTop: hp(15),
       }}
     >
      <Text
        style={{
           color: "#000000",
          fontSize: fontSize(15),
          fontFamily: fontFamily.poppins400,
         }}
      >
        View Services
    </Text>
    </View>
  </View>
    {/* </View> */}
    </TouchableOpacity>
  );
};

const studios = [
  { id: "1", name: "Star Studio", city: "", followers: "2.5M", rating: "4.5",arrowIcon: Images.white_right_icon },
  { id: "2", name: "Moonlight Studio", city: "", followers: "2.5M", rating: "4.5",arrowIcon: Images.white_right_icon },
  { id: "3", name: "Decent Studio", city: "", followers: "2.5M", rating: "4.5",arrowIcon: Images.blue_icon },
];


const OptionItem = ({ title, icon }) => {
  const [rotated, setRotated] = useState(false); // 👈 toggle state for rotation

  return (
    <TouchableOpacity
      onPress={() => setRotated((prev) => !prev)} // 👈 toggle on click
      style={{
        width: wp(140),
        height: hp(33),
        borderRadius: 10,
        borderColor: "#E0E0E0",
        borderWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 12,
        marginRight: 12,
      }}
    >
      <Text
        style={{
          
          fontSize: fontSize(14),
          color: "#000000",
        fontFamily:fontFamily.poppins400
        }}
      >
        {title}
      </Text>

      <Image
        source={icon}
        style={{
          width: wp(8),
          height: 10.46,
          resizeMode: "contain",
          transform: [{ rotate: rotated ? "90deg" : "0deg" }], // 👈 rotate 90°
        }}
      />
    </TouchableOpacity>
  );
};
 
const PhotoStudioScreen = () =>{
  const navigation = useNavigation();
 const route = useRoute();
  const { city } = route.params || {};  // ✅ city receive
   const [modalVisible, setModalVisible] = useState(false);

  return(
          <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
              
         
          <View 
          style={{ 
            flexDirection: "row", 
            alignItems: "center", 
            justifyContent: "space-between", 
            marginLeft: wp(25), 
            marginRight: wp(27), 
            marginTop:hp(13)
          }}
        >
          {/* Left group: back + texts */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image 
                source={Images.back_icon} 
                style={{ width: 16, height: 16, resizeMode: "cover", marginRight: 20 }}
              />
            </TouchableOpacity>

            <View>
              <Text style={{ color:colors.pureBlack, fontSize: fontSize(16), fontFamily:fontFamily.poppins400}}>
                Photo Studios
              </Text>
              <Text style={{ fontSize: fontSize(13), fontFamily:fontFamily.poppins400, color:"#868686" }}>
                {city ? city : "No City Selected"}
              </Text>
            </View>
          </View>

          {/* Right side: edit icon */}
           <TouchableOpacity onPress={() => setModalVisible(true)}>
    <Image
      source={Images.edit_icon}
      style={{
        width: hp(14.35),
        height: hp(14.35),
        resizeMode: "contain",
      }}
    />
  </TouchableOpacity>
  {/* Edit Modal */}
  <Modal
  transparent={true}
  animationType="fade"
  visible={modalVisible}
  onRequestClose={() => setModalVisible(false)}
>
  <View
    style={{
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)", // dark overlay
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    {/* White Box Container */}
    <View
      style={{
        width: wp(375),
        height: hp(201),
        backgroundColor: "#fff",
        // borderRadius: 20,
        borderTopRightRadius:20,
        borderTopLeftRadius:20,
        paddingVertical: hp(20),
      }}
    >
      <View style={{ flexDirection: "row", 
        marginTop: hp(32), 
        marginHorizontal: wp(24)
          }}>
        <View style={{
              width:25,
              // backgroundColor:"pink",
              alignItems:"center"
            }}>
        <ShareProfileIcon style={{ marginTop: 7,}} />
        </View>
        <View style={{ flexDirection: "column",
            marginLeft: wp(21)
            }}>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(16),
              fontFamily:fontFamily.poppins400
              
            }}
          >
            Short by Popular
          </Text>
      
          <Text
            style={{
              color: "#C1C1C1",
              fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
              // marginTop: hp(6),
            }}
          >
            Share on different social media
          </Text>
        </View>
      </View>

      <View style={{ flexDirection: "row", 
        marginTop: hp(26), 
        marginHorizontal: wp(24)
          }}>
        <View style={{
              width:25,
              // backgroundColor:"pink",
              alignItems:"center"
            }}>
        <ShareProfileIcon style={{ marginTop: 7,}} />
        </View>
        <View style={{ flexDirection: "column",
            marginLeft: wp(21)
            }}>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(16),
              fontFamily:fontFamily.poppins400
              
            }}
          >
            Short by Recents
          </Text>
      
          <Text
            style={{
              color: "#C1C1C1",
              fontSize: fontSize(12),
              fontFamily:fontFamily.poppins400
              // marginTop: hp(6),
            }}
          >
            Share on different social media
          </Text>
        </View>
      </View>
      </View>
  </View>
</Modal>

        </View>
          {/* Full width divider */}
             <View
                  style={{
                    height: 1,
                      backgroundColor: "#EEEEEE",
                      width: "100%",
                       marginTop: 20,
                      }}>
            </View>
           <View style={{ marginTop: 15 ,}}>
              <FlatList
                data={options}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <OptionItem title={item.title} icon={item.icon} />}
                contentContainerStyle={{ paddingHorizontal: wp(27) ,}} // <-- add left & right padding
              />
            </View>

            <FlatList
          data={studios}                // your array of studios
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <StudioCard studio={item} />}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: hp(110) }}
        />
          </SafeAreaView>
  )
}
export default PhotoStudioScreen;


// import React,{useState} from "react";
// import { Image, Text, View ,FlatList,TouchableOpacity} from "react-native";
// import { Images, PurpleIcon } from "../../assets";
// import { fontSize, hp, wp } from "../../utils/helpers";
// import { fontFamily } from "../../utils";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import { colors } from "../../utils/colors";
// import { SafeAreaView } from "react-native-safe-area-context";
// const PhotoStudioScreen=()=>{
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { city } = route.params || {}; 

//   const options = [
//   { id: "1", title: "Short By", icon: Images.tab_up_icon },
//   { id: "2", title: "Ratings", icon: Images.tab_up_icon },
//   { id: "3", title: "Proxale", icon: Images.tab_up_icon },
// ];
//   const OptionItem = ({ title, icon }) => {
//  const [rotated, setRotated] = useState(false); 
//   return (

//     <TouchableOpacity
//       onPress={() => setRotated((prev) => !prev)} 
//       style={{
//         width: wp(140),
//         height: hp(33),
//         borderRadius: 10,
//         borderColor: "#E0E0E0",
//         borderWidth: 1,
//         flexDirection: "row",
//         justifyContent: "space-between",
//         alignItems: "center",
//         paddingHorizontal: 12,
//         marginRight: 12,
//       }}
//     >
//       <Text
//         style={{
//           fontFamily: fontFamily.semibold,
//           fontSize: 14,
//           color: "#000000",
//           fontWeight: "600",
//         }}
//       >
//         {title}
//       </Text>

//       <Image
//         source={icon}
//         style={{
//           width: wp(8),
//           height: 10.46,
//           resizeMode: "contain",
//           transform: [{ rotate: rotated ? "90deg" : "0deg" }], // 👈 rotate 90°
//         }}
//       />
//     </TouchableOpacity>
//   );
//   };
//   return(

//     <SafeAreaView style={{flex:1, backgroundColor:colors}}> 

//    <View
//     style={{
//     flexDirection: "row",
//     alignItems: "center",
//     marginTop: hp(15),
//     marginHorizontal: wp(17),
//   }}
// >
//   {/* 🔙 Back icon */}
//   <TouchableOpacity onPress={() => navigation.goBack()}>
//     <Image
//       source={Images.back_icon}
//       style={{ width: 14, height: 14, resizeMode: "contain" }}
//     />
//   </TouchableOpacity>

//   <View style={{ flex: 1, marginLeft: wp(19) }}>
//     <Text
//       style={{
//         color: "#000000",
//         fontWeight: "700",
//         fontSize: fontSize(16),
//       }}
//     >
//       Photo Studios
//     </Text>

//     <Text
//       style={{
//         fontSize: fontSize(13),
//         fontWeight: "400",
//         color: "#8C8C8C",
//         marginTop: hp(2),
//       }}
//     >
//       {city ? city : "No City Selected"}
//     </Text>
//   </View>

//   <Image
//     source={Images.edit_icon}
//     style={{
//       width: hp(14.35),
//       height: hp(14.35),
//       resizeMode: "contain",
//     }}
//   />
// </View>

//     <View style={{
//       width:'100%',
//       borderWidth:1,
//       borderColor:"#EEEEEE",
//       marginTop:hp(15)
//     }}/>

//    <View style={{ marginTop: 15 ,}}>
//               <FlatList
//                 data={options}
//                  horizontal
//                showsHorizontalScrollIndicator={false}
//                  keyExtractor={(item) => item.id}
//                  renderItem={({ item }) => <OptionItem title={item.title} icon={item.icon} />}
//                  contentContainerStyle={{ paddingHorizontal: wp(17) ,}} // <-- add left & right padding
//          /> 
//             </View>

//   <TouchableOpacity onPress={()=>navigation.navigate("StarStudioScreen")}>
//   <View style={{
//   borderRadius: 25,
//   // width: wp(340),
//   height: hp(192),
//   borderWidth: 1,
//   borderColor: "#E3E3E3",
//   marginHorizontal: wp(17),
//   marginTop: hp(15),
//   // backgroundColor:'red'
// }}>
//   <View style={{
//     marginTop: hp(30),
//     marginHorizontal: wp(25),
//     flexDirection: "row",
//     alignItems: "center",
//     // backgroundColor:'red'
//   }}>

//     <Image source={Images.studio_image} style={{ width: hp(55), height: hp(55),  resizeMode:'contain'}} />

//     {/* Right Side Texts (column wise) */}
//     <View style={{ marginLeft: wp(16) }}>

//       <View style={{flexDirection:"row", alignItems:'center'}}>

//       <Text style={{ color: "#000", fontSize: fontSize(17), fontWeight: "700", }}>Star Studio</Text>

//       <Image source={Images.white_right_icon} style={{width:14.67, height:14, resizeMode:'contain', left:wp(10)}}/>
//     </View>

//       <Text style={{ color: "#868686", fontSize: fontSize(12), fontWeight: "400", marginTop: hp(3) }}> {city ? city : "No City Selected"}</Text>
//         <View style={{
//         flexDirection:'row',
//         alignItems:'center',
//         top:hp(16)
//       }}>
//         <Text style={{
//           color:'#000000',
//           fontSize:fontSize(13),
//           fontWeight:"700",
//         }}>2.5M</Text>

//           <Text style={{
//           color:'#868686',
//           fontSize:fontSize(13),
//           fontWeight:"700",
//         }}> Followers</Text>
//          <View
//           style={{
//             width: 1,
//             height: hp(12),
//             backgroundColor: "#E3E3E3",
//             marginHorizontal: 18,
//           }}/>
         
//        <PurpleIcon/>
//         <Text style={{
//             color:'#000000',
//           fontSize:fontSize(13),
//           fontWeight:"700",
//           marginHorizontal:wp(13)
//         }}>4.5</Text>
//       </View>
//     </View>
//   </View>
//    <View style={{
//         // width:"100%",
//         marginHorizontal:wp(25),
//         borderWidth:1,
//         borderColor:"#E3E3E3",
//         marginTop:hp(45)
//       }}
//       />
//  <View
//   style={{
//     marginHorizontal: wp(25),
//     marginTop: hp(17),
//     flexDirection: "row",
//     alignItems: "center",
//     justifyContent: "space-between",
//     height: hp(17),
//   }}
// >
//   <Text
//     style={{
//       color: "#000000",
//       fontSize: fontSize(14),
//       fontWeight: "500",
//       includeFontPadding: false,  // removes Android default padding
//       textAlignVertical: "center", // ensures vertical center text
//     }}
//   >
//     View Services
//   </Text>

//   <Image
//     source={Images.icon_tab}
//     style={{
//       width: wp(6.88),
//       height: hp(14),
//       resizeMode: "contain",
//     }}
//   />
// </View>
// </View>
// </TouchableOpacity>

// </SafeAreaView>
//   )
// }
// export default PhotoStudioScreen;




// import React, { useState } from "react";
// import {
//   Image,
//   Text,
//   View,
//   FlatList,
//   TouchableOpacity,
//   Modal,
// } from "react-native";
// import { Images, PurpleIcon, ShareProfileIcon } from "../../assets";
// import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
// import { useNavigation, useRoute } from "@react-navigation/native";
// import { SafeAreaView } from "react-native-safe-area-context";

// const PhotoStudioScreen = () => {
//   const navigation = useNavigation();
//   const route = useRoute();
//   const { city } = route.params || {};
//   const [modalVisible, setModalVisible] = useState(false);


//   // ✅ Dummy Studio Data
//   const studios = [
//     {
//       id: "1",
//       name: "Star Studio",
//       followers: "2.5M",
//       rating: "4.5",
//       city: city || "Ahmedabad",
//       image: Images.studio_image,
//     },
//     {
//       id: "2",
//       name: "Pixel Arts Studio",
//       followers: "1.8M",
//       rating: "4.7",
//       city: city || "Surat",
//       image: Images.studio_image,
//     },
//     {
//       id: "3",
//       name: "CineShot Studio",
//       followers: "3.2M",
//       rating: "4.9",
//       city: city || "Rajkot",
//       image: Images.studio_image,
//     },
//   ];

//   // ✅ Option Buttons (already in your code)
//   const options = [
//     { id: "1", title: "Short By", icon: Images.tab_up_icon },
//     { id: "2", title: "Ratings", icon: Images.tab_up_icon },
//     { id: "3", title: "Proxale", icon: Images.tab_up_icon },
//   ];

//   // Option Button Component
//   const OptionItem = ({ title, icon }) => {
//     const [rotated, setRotated] = useState(false);
//     return (
//       <TouchableOpacity
//         onPress={() => setRotated((prev) => !prev)}
//         style={{
//           width: wp(140),
//           height: hp(33),
//           borderRadius: 10,
//           borderColor: "#E0E0E0",
//           borderWidth: 1,
//           flexDirection: "row",
//           justifyContent: "space-between",
//           alignItems: "center",
//           paddingHorizontal: 12,
//           marginRight: 12,
//         }}
//       >
//         <Text
//           style={{
//             fontSize: 14,
//             color: "#000000",
//             fontFamily:fontFamily.poppins400
//           }}
//         >
//           {title}
//         </Text>

//         <Image
//           source={icon}
//           style={{
//             width: wp(8),
//             height: 10.46,
//             resizeMode: "contain",
//             transform: [{ rotate: rotated ? "90deg" : "0deg" }],
//           }}
//         />
//       </TouchableOpacity>
//     );
//   };

//   // ✅ Studio Card Component
//   const StudioCard = ({ item }) => (
//     <TouchableOpacity
//       activeOpacity={0.8}
//       onPress={() => navigation.navigate("StarStudioScreen")}
//       style={{
//         borderRadius: 25,
//         borderWidth: 1,
//         borderColor: "#E3E3E3",
//         marginHorizontal: wp(17),
//         marginTop: hp(15),
//         height: hp(192),
//       }}
//     >
//       {/* Top Section */}
//       <View
//         style={{
//           marginTop: hp(30),
//           marginHorizontal: wp(25),
//           flexDirection: "row",
//           alignItems: "center",
//           backgroundColor:'yellow'
//         }}
//       >
//         <Image
//           source={item.image}
//           style={{ width: hp(55), height: hp(55), resizeMode: "contain" }}
//         />

//         <View style={{ marginLeft: wp(16),}}>
//           <View style={{ flexDirection: "row", alignItems: "center" }}>
//             <Text
//               style={{
//                 color: "#000",
//                 fontSize: fontSize(16),
//                 fontFamily:fontFamily.poppins600,
//                 textAlignVertical:"center",
//                 includeFontPadding:false
//               }}
//             >
//               {item.name}
//             </Text>
//             <Image
//               source={Images.white_right_icon}
//               style={{
//                 width: 14.67,
//                 height: 14,
//                 resizeMode: "contain",
//                 left: wp(10),
//               }}
//             />
//           </View>

//           <Text
//             style={{
//               color: "#868686",
//               fontSize: fontSize(12),
//               fontFamily:fontFamily.poppins400,
//               // marginTop: hp(3),
//             }}
//           >
//             {item.city}
//           </Text>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               top: hp(16),
//               backgroundColor:"red"
//             }}
//           >
//             <Text
//               style={{
//                 color: "#000000",
//                 fontSize: fontSize(12),
//                 fontFamily:fontFamily.poppins500
//               }}
//             >
//               {item.followers}
//             </Text>
//             <Text
//               style={{
//                 color: "#868686",
//                 fontSize: fontSize(12),
//                  fontFamily:fontFamily.poppins500
//               }}
//             >
//               {" "}
//               Followers
//             </Text>
//             <View
//               style={{
//                 width: 1,
//                 height: hp(12),
//                 backgroundColor: "#E3E3E3",
//                 marginHorizontal: 18,
//               }}
//             />
//             <PurpleIcon />
//             <Text
//               style={{
//                 color: "#000000",
//                 fontSize: fontSize(12),
//                    fontFamily:fontFamily.poppins500,
//                 marginHorizontal: wp(13),
//                 textAlignVertical:"center",
//                 includeFontPadding:false
//               }}
//             >
//               {item.rating}
//             </Text>
//           </View>
//         </View>
//       </View>

//       {/* Divider */}
//       <View
//         style={{
//           marginHorizontal: wp(25),
//           borderWidth: 1,
//           borderColor: "#E3E3E3",
//           marginTop: hp(45),
//         }}
//       />

//       {/* Bottom Section */}
//       <View
//         style={{
//           marginHorizontal: wp(25),
//           marginTop: hp(17),
//           flexDirection: "row",
//           alignItems: "center",
//           justifyContent: "space-between",
//         }}
//       >
//         <Text
//           style={{
//             color: "#000000",
//             fontSize: fontSize(14),
//            fontFamily:fontFamily.poppins500
//           }}
//         >
//           View Services
//         </Text>

//         <Image
//           source={Images.icon_tab}
//           style={{
//             width: wp(6.88),
//             height: hp(14),
//             resizeMode: "contain",
//           }}
//         />
//       </View>
//     </TouchableOpacity>
//   );

//   // ✅ MAIN RETURN
//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
//       {/* Header
//       <View
//         style={{
//           flexDirection: "row",
//           alignItems: "center",
//           marginTop: hp(15),
//           marginHorizontal: wp(17),
//           backgroundColor:"red"
//                 }}
//       >
//         <TouchableOpacity onPress={() => navigation.goBack()}>
//           <Image
//             source={Images.back_icon}
//             style={{ width: 14, height: 14, resizeMode: "contain" }}
//           />
//         </TouchableOpacity>

//         <View style={{ flex: 1, marginLeft: wp(19) }}>
//           <Text
//             style={{
//               color: "#000000",
//               fontFamily:fontFamily.poppins400,
//               fontSize: fontSize(16),
//             }}
//           >
//             Photo Studios
//           </Text>
//           <Text
//             style={{
//               fontSize: fontSize(13),
//              fontFamily:fontFamily.poppins400,
//               color: "#8C8C8C",
//             }}
//           >
//             {city ? city : "No City Selected"}
//           </Text>
//         </View> */}

//         <View
//       style={{
//         flexDirection: "row",
//     alignItems: "flex-start", // align top edge instead of vertical center
//     marginTop: hp(15),
//     marginHorizontal: wp(17),
//   }}
// >
//   {/* Back Icon */}
//   <TouchableOpacity
//     onPress={() => navigation.goBack()}
//     style={{
//       padding: 5, // gives a little tap area
//       marginTop: hp(4), // adjust this slightly to align perfectly with text
//     }}
//   >
//     <Image
//       source={Images.back_icon}
//       style={{ width: 14, height: 14, resizeMode: "contain" }}
//     />
//   </TouchableOpacity>

//   {/* Title + City */}
//   <View style={{ flex: 1, marginLeft: wp(19) }}>
//     <Text
//       style={{
//         color: "#000000",
//         fontFamily: fontFamily.poppins500,
//         fontSize: fontSize(16),
//       }}
//     >
//       Photo Studios
//     </Text>
//     <Text
//       style={{
//         fontSize: fontSize(13),
//         fontFamily: fontFamily.poppins400,
//         color: "#8C8C8C",
//         marginTop: hp(2), // add spacing between title and city
//       }}
//     >
//       {city ? city : "No City Selected"}
//     </Text>
//   </View>



//         <TouchableOpacity onPress={() => setModalVisible(true)}>
//           <Image
//             source={Images.edit_icon}
//             style={{
//               width: hp(14.35),
//               height: hp(14.35),
//               resizeMode: "contain",
//             }}
//           />
//         </TouchableOpacity>
//         {/* Edit Modal */}
// <Modal
//   transparent={true}
//   animationType="fade"
//   visible={modalVisible}
//   onRequestClose={() => setModalVisible(false)}
// >
//   <View
//     style={{
//       flex: 1,
//       backgroundColor: "rgba(0,0,0,0.4)", // dark overlay
//       justifyContent: "center",
//       alignItems: "center",
//     }}
//   >
//     {/* White Box Container */}
//     <View
//       style={{
//         width: wp(375),
//         height: hp(201),
//         backgroundColor: "#fff",
//         // borderRadius: 20,
//         borderTopRightRadius:20,
//         borderTopLeftRadius:20,
//         paddingVertical: hp(20),
//       }}
//     >
//       <View style={{ flexDirection: "row", 
//         marginTop: hp(32), 
//         marginHorizontal: wp(24)
//           }}>
//         <View style={{
//               width:25,
//               // backgroundColor:"pink",
//               alignItems:"center"
//             }}>
//         <ShareProfileIcon style={{ marginTop: 7,}} />
//         </View>
//         <View style={{ flexDirection: "column",
//             marginLeft: wp(21)
//             }}>
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: fontSize(16),
//               fontFamily:fontFamily.poppins400
              
//             }}
//           >
//             Short by Popular
//           </Text>
      
//           <Text
//             style={{
//               color: "#C1C1C1",
//               fontSize: fontSize(12),
//               fontFamily:fontFamily.poppins400
//               // marginTop: hp(6),
//             }}
//           >
//             Share on different social media
//           </Text>
//         </View>
//       </View>

//       <View style={{ flexDirection: "row", 
//         marginTop: hp(26), 
//         marginHorizontal: wp(24)
//           }}>
//         <View style={{
//               width:25,
//               // backgroundColor:"pink",
//               alignItems:"center"
//             }}>
//         <ShareProfileIcon style={{ marginTop: 7,}} />
//         </View>
//         <View style={{ flexDirection: "column",
//             marginLeft: wp(21)
//             }}>
//           <Text
//             style={{
//               color: "#000000",
//               fontSize: fontSize(16),
//               fontFamily:fontFamily.poppins400
              
//             }}
//           >
//             Short by Recents
//           </Text>
      
//           <Text
//             style={{
//               color: "#C1C1C1",
//               fontSize: fontSize(12),
//               fontFamily:fontFamily.poppins400
//               // marginTop: hp(6),
//             }}
//           >
//             Share on different social media
//           </Text>
//         </View>
//       </View>
//       </View>
//   </View>
// </Modal>


//       </View>

//       <View
//         style={{
//           width: "100%",
//           borderWidth: 1,
//           borderColor: "#EEEEEE",
//           marginTop: hp(15),
//         }}
//       />

//       {/* Option Buttons */}
//       <View style={{ marginTop: 15 }}>
//         <FlatList
//           data={options}
//           horizontal
//           showsHorizontalScrollIndicator={false}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <OptionItem title={item.title} icon={item.icon} />
//           )}
//           contentContainerStyle={{ paddingHorizontal: wp(17) }}
//         />
//       </View>

//       {/* ✅ Studio List */}
//       <FlatList
//         data={studios}
//         keyExtractor={(item) => item.id}
//         renderItem={({ item }) => <StudioCard item={item} />}
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={{ paddingBottom: hp(100) }}
//       />
//     </SafeAreaView>
//   );
// };

// export default PhotoStudioScreen;