// import React from "react";
// import { View,Text, TextInput } from "react-native";
// import { hp, wp } from "../../utils/helpers";
// import { fontFamily } from "../../utils";
// import GradientButton from "../../components/GradientButton";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { fontSize } from "../../utils/helpers";
// const ContactDetailsScreen=()=>{
//   return(
//     <SafeAreaView style={{flex:1, backgroundColor:'#fff'}}>
//     <View style={{
//       marginTop:hp(37),
//       // marginHorizontal:wp(47)
//       alignItems:'center'
//     }}>
//       <Text style={{
//         color:'#0F52BA',
//         fontSize:fontSize(24),
//         fontWeight:'600',
//       }}>Update Contact Details</Text>
//     </View>

//      <View style={{
//       marginTop:hp(31),
//       marginHorizontal:wp(39)
//     }}>
//       <Text style={{
//         color:'#000000',
//         fontSize:14,
//         fontWeight:'600',
//       }}>Business Location</Text>
//     </View>
    
//         <View style={{
//           // width:"100%",
//           marginHorizontal:wp(39),
//           height:hp(50),
//           borderWidth:1,
//           borderColor:"#CDCDCD",
//           top:hp(9)
//         }}>
        
//         <TextInput 
//           placeholder="Ahmedabad, Gujarat 342213, India"
//           placeholderTextColor={"#000000"}
//           style={{
//           color:"#000000",
//           left:wp(11),
//           fontSize:fontSize(14),
//           fontWeight:"400"
//         }}
//         />
//         </View>

//       <View style={{
//       marginTop:hp(21),
//       marginHorizontal:wp(39)
//        }}>
//       <Text style={{
//         color:'#000000',
//         fontSize:fontSize(14),
//         fontWeight:'600',
//       }}>Phone Number</Text>
//     </View>

//         <View style={{
//           // width:"100%",
//           marginHorizontal:wp(39),
//           height:hp(50),
//           borderWidth:1,
//           borderColor:"#CDCDCD",
//           top:hp(9)
//         }}>
        
//         <TextInput 
//           placeholder="+91 90000 00001"
//           placeholderTextColor={"#000000"}
//           style={{
//           color:"#000000",
//           left:wp(11),
//           fontSize:fontSize(14),
//           fontWeight:"400"
//         }}
//         />
//         </View>

//         <View style={{
//       marginTop:hp(21),
//       marginHorizontal:wp(39)
//        }}>
//       <Text style={{
//         color:'#000000',
//         fontSize:fontSize(14),
//         fontWeight:'600',
//       }}>Email Address</Text>
//     </View>

//         <View style={{
//           // width:"100%",
//           marginHorizontal:wp(39),
//           height:hp(50),
//           borderWidth:1,
//           borderColor:"#CDCDCD",
//           top:hp(9)
//         }}>
        
//         <TextInput 
//           placeholder="starstudio@gmail.com"
//           placeholderTextColor={"#000000"}
//           style={{
//           color:"#000000",
//           left:wp(11),
//           fontSize:fontSize(14),
//           fontWeight:"400"
//         }}
//         />
//         </View>

      
//         <View style={{
//       marginTop:hp(21),
//       marginHorizontal:wp(39)
//        }}>
//       <Text style={{
//         color:'#000000',
//         fontSize:fontSize(14),
//         fontWeight:'600',
//       }}>Website URL</Text>
//     </View>

//         <View style={{
//           // width:"100%",
//           marginHorizontal:wp(39),
//           height:hp(50),
//           borderWidth:1,
//           borderColor:"#CDCDCD",
//           top:hp(9)
//         }}>
        
//         <TextInput 
//           placeholder="www.starstudio.com"
//           placeholderTextColor={"#000000"}
//           style={{
//           color:"#000000",
//           left:wp(11),
//           fontSize:fontSize(14),
//           fontWeight:"400"
//         }}
//         />
//         </View>

//       <View style={{
//       flexDirection:'row',
//       alignItems:"center",
//       gap:wp(36),
//       marginHorizontal:wp(39),
//       marginTop:35
//       // position:"absolute",
//       // backgroundColor:'red',
//       // top:hp(38),
//       // bottom:hp(37)
//     }}>
//       <GradientButton
//       type="outfill"
//       title={"Not Now"}
//       buttonStyle={{width:wp(98)}}

//       textStyle={{ fontWeight:'700'}}
//       />

//       <GradientButton
//       type="filled"
//       title={"Submit"}
//       buttonStyle={{width:wp(178)}}

//       textStyle={{ fontWeight:'700', fontSize:fontSize(14)}}
//       />
//     </View>
//     </SafeAreaView>
//   )
// }
// export default ContactDetailsScreen;


import React from "react";
import { View, Text, TextInput, Modal, TouchableOpacity } from "react-native";
import { hp, wp, fontSize, fontFamily } from "../../utils/helpers";
import GradientButton from "../../components/GradientButton";
import { SafeAreaView } from "react-native-safe-area-context";

const ContactDetailsScreen = () => {
  const [showModal, setShowModal] = React.useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View style={{ marginTop: hp(37), alignItems: "center" }}>
        <Text style={{ color: "#0F52BA", fontSize: fontSize(24),fontFamily:fontFamily.poppins400}}>
          Update Contact Details
        </Text>
      </View>

      {/* Business Location */}
      <View style={{ marginTop: hp(31), marginHorizontal: wp(39) }}>
        <Text style={{ color: "#000000", fontSize:fontSize(14), fontFamily:fontFamily.poppins400}}>Business Location</Text>
      </View>
      <View style={{ marginHorizontal: wp(39), height: hp(50), borderWidth: 1, borderColor: "#CDCDCD", top: hp(9), justifyContent: "center" }}>
        <TextInput
          placeholder="Ahmedabad, Gujarat 342213, India"
          placeholderTextColor="#000000"
          style={{ color: "#000000", left: wp(11), fontSize: fontSize(14),fontFamily:fontFamily.poppins400}}
        />
      </View>

      {/* Phone Number */}
      <View style={{ marginTop: hp(21), marginHorizontal: wp(39) }}>
        <Text style={{ color: "#000000", fontSize: fontSize(14), fontFamily:fontFamily.poppins400 }}>Phone Number</Text>
      </View>
      <View style={{ marginHorizontal: wp(39), height: hp(50), borderWidth: 1, borderColor: "#CDCDCD", top: hp(9), justifyContent: "center" }}>
        <TextInput
          placeholder="+91 90000 00001"
          placeholderTextColor="#000000"
          style={{ color: "#000000", left: wp(11), fontSize: fontSize(14), fontFamily:fontFamily.poppins400}}
        />
      </View>

      {/* Email Address */}
      <View style={{ marginTop: hp(21), marginHorizontal: wp(39) }}>
        <Text style={{ color: "#000000", fontSize: fontSize(14),fontFamily:fontFamily.poppins400}}>Email Address</Text>
      </View>
      <View style={{ marginHorizontal: wp(39), height: hp(50), borderWidth: 1, borderColor: "#CDCDCD", top: hp(9), justifyContent: "center" }}>
        <TextInput
          placeholder="starstudio@gmail.com"
          placeholderTextColor="#000000"
          style={{ color: "#000000", left: wp(11), fontSize: fontSize(14), fontFamily:fontFamily.poppins400 }}
        />
      </View>

      {/* Website URL */}
      <View style={{ marginTop: hp(21), marginHorizontal: wp(39) }}>
        <Text style={{ color: "#000000", fontSize: fontSize(14), fontFamily:fontFamily.poppins400 }}>Website URL</Text>
      </View>
      <View style={{ marginHorizontal: wp(39), height: hp(50), borderWidth: 1, borderColor: "#CDCDCD", top: hp(9), justifyContent: "center" }}>
        <TextInput
          placeholder="www.starstudio.com"
          placeholderTextColor="#000000"
          style={{ color: "#000000", left: wp(11), fontSize: fontSize(14),fontFamily:fontFamily.poppins400}}
        />
      </View>

      {/* Buttons */}
      <View style={{ flexDirection: "row", alignItems: "center",justifyContent:"space-between", marginHorizontal: wp(39), marginTop: 35 }}>
        <GradientButton type="outfill" title={"Not Now"} buttonStyle={{ width: wp(98) }} textStyle={{fontFamily:fontFamily.poppins600 }} />

        <GradientButton
          type="filled"
          title={"Submit"}
          buttonStyle={{ width: wp(178) }}
          textStyle={{ fontFamily:fontFamily.poppins600, fontSize: fontSize(14) }}
          onPress={() => setShowModal(true)} // ✅ Show modal on submit
        />
      </View>

      {/* Modal */}
      <Modal
        visible={showModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowModal(false)}
      >
        {/* Background overlay */}
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.3)", justifyContent: "center", alignItems: "center" }}
          activeOpacity={1}
          onPress={() => setShowModal(false)} // close modal on outside press
        >
          {/* Modal content */}
          <View
            style={{
              width: 340, 
              height: 264, 
              backgroundColor: "#fff",
              borderRadius: 12,
              // padding: 20,
              // justifyContent: "space-between",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.3,
              // shadowRadius: 4,
              // elevation: 5,
            }}
          >
            <View style={{
              marginTop:hp(60),
              marginHorizontal:wp(77),
              alignItems:"center",
              // backgroundColor:"pink"
            }}>
              <Text style={{
                color:"#000000",
                fontSize:fontSize(19),
                fontFamily:fontFamily.poppins400
              }}>Are you sure want</Text>

              <Text style={{
                color:'#000000',
                fontSize:fontSize(12),
                fontFamily:fontFamily.poppins400,
                lineHeight:28
              }}>Hide Your Profile?</Text>
            </View>
           
            <View
            style={{
              position: "absolute",      
              bottom: hp(50),          
              left: wp(34),
              right: wp(34),
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              // backgroundColor:"pink"
            }}
          >
            <GradientButton
              title={"Not Now"}
              type="outfill"
              buttonStyle={{ width: wp(126) }}
              onPress={() => console.log("Not Now pressed")} 
            />

            <GradientButton
              title={"Yes, Delete"}
              type="filled"
              buttonStyle={{ width: wp(126) }}
              onPress={() => console.log("Delete pressed")} 
            />
          </View>

          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

export default ContactDetailsScreen;
