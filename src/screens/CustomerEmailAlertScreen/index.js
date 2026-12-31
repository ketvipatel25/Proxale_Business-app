// import React from "react";
// import { Image, Text, TouchableOpacity, View } from "react-native";
// import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
// import { Images } from "../../assets";
// import CheckBoxComponent from "../../components/CheckBoxComponent";
// import { useNavigation } from "@react-navigation/native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { colors } from "../../utils/colors";
// const CustomerEmailAlertScreen=()=>{
//   const navigation = useNavigation();
//   return(
//     <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
//     <View style={{
//       marginHorizontal:wp(22),
//       marginTop:hp(15),
//       flexDirection:"row",
//       alignItems:'center'
//     }}>
//     <TouchableOpacity onPress={()=>navigation.goBack()}>
//     <Image source={Images.back_icon} style={{width:14, height:14, resizeMode:'contain'}}/>
//     </TouchableOpacity>
//     <View style={{flex:1, alignItems:'center'}}>
//       <Text style={{
//         color:"#000000",
//         fontSize:fontSize(14),
//         fontFamily:fontFamily.poppins400
//       }}>Notifications</Text>
//       </View>
//     </View>
//      <View
//         style={{
//           width: "100%",
//           borderWidth: 1,
//           borderColor: "#F2F2F2",
//           marginTop: hp(15),}}
//       />

//       <View style={{
//         marginTop:hp(23),
//         marginHorizontal:wp(17)
//       }}>
//         <Text  style={{
//         color:"#000000",
//         fontSize:fontSize(12),
//        fontFamily:fontFamily.poppins600
//       }}>Match Mail & Photo Match Mail   </Text>
//       </View>

//       <View style={{
//         marginHorizontal:wp(17),
//         flexDirection:"row",
//         marginTop:hp(15)
//       }}>
//         <CheckBoxComponent/>
//         <Text style={{
//           color:"black",
//           fontSize:fontSize(15),
//           fontFamily:fontFamily.poppins400,
//           marginLeft:wp(15)
//         }}>Send me Broader Matches if there are{"\n"}no new Preferred Matches</Text>
//       </View>

//       <View style={{
//         marginHorizontal:wp(17),
//         borderWidth:1,
//         borderColor:"#E7E7E7",
//         marginTop:hp(24)
//       }}/>

//       <View style={{
//         marginTop:hp(19),
//         marginHorizontal:wp(17)
//       }}>
//         <Text  style={{
//         color:"#000000",
//         fontSize:fontSize(12),
//         fontFamily:fontFamily.poppins600
//       }}>Email Alerts</Text>
//       </View>
// <View
//   style={{
//     flexDirection: "row",
//     flexWrap: "wrap",
//     marginHorizontal: wp(18),
//     marginTop: hp(18),
//   }}
// >
//   {/* Item 1 */}
//   <View
//     style={{
//       width: "50%",
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: hp(20),
//     }}
//   >
//     <CheckBoxComponent />
//     <Text
//       style={{
//         color: "#000000",
//         fontSize: fontSize(16),
//         fontFamily:fontFamily.poppins400,
//         marginLeft: wp(17),
//       }}
//     >
//       Daily
//     </Text>
//   </View>

//   {/* Item 2 */}
//   <View
//     style={{
//       width: "50%",
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: hp(20),
//     }}
//   >
//     <CheckBoxComponent />
//     <Text
//       style={{
//         color: "#000000",
//         fontSize: fontSize(16),
//         fontFamily:fontFamily.poppins400,
//         marginLeft: wp(17),
//       }}
//     >
//      Tri-Weekly
//     </Text>
//   </View>

//   {/* Item 3 */}
//   <View
//     style={{
//       width: "50%",
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: hp(20),
//     }}
//   >
//     <CheckBoxComponent />
//     <Text
//       style={{
//         color: "#000000",
//         fontSize: fontSize(16),
//         fontFamily:fontFamily.poppins400,
//         marginLeft: wp(17),
//       }}
//     >
//     Weekly
//     </Text>
//   </View>

//   {/* Item 4 */}
//   <View
//     style={{
//       width: "50%",
//       flexDirection: "row",
//       alignItems: "center",
//       marginBottom: hp(20),
//     }}
//   >
//     <CheckBoxComponent />
//     <Text
//       style={{
//         color: "#000000",
//         fontSize: fontSize(16),
//         fontFamily:fontFamily.poppins400,
//         marginLeft: wp(17),
//       }}
//     >
//       Unsubscribe
//     </Text>
//   </View>
// </View>

// <View style={{
//   marginHorizontal:wp(18),
//   borderWidth:1,
//   borderColor:"#E7E7E7",
//   marginTop:hp(22)
// }}/>
// </SafeAreaView>
//  )
// }
// export default CustomerEmailAlertScreen;

import React from 'react';
import {Image, Text, TouchableOpacity, View} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {Images} from '../../assets';
import CheckBoxComponent from '../../components/CheckBoxComponent';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../utils/colors';
const CutomerEmailAlertScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <View
        style={{
          marginHorizontal: wp(22),
          marginTop: hp(15),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={Images.back_icon}
            style={{width: 14, height: 14, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Email & SMS Alert
          </Text>
        </View>
      </View>
      <View
        style={{
          width: '100%',
          borderWidth: 1,
          borderColor: '#F2F2F2',
          marginTop: hp(15),
        }}
      />

      <View
        style={{
          marginTop: hp(23),
          marginHorizontal: wp(17),
        }}>
        <Text
          style={{
            color: '#000000',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins600,
          }}>
          Match Mail & Photo Match Mail{' '}
        </Text>
      </View>

      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Receive notifications via Email
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Receive notifications via SMS
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          borderWidth: 1,
          borderColor: '#E7E7E7',
          marginTop: hp(24),
        }}
      />

      <View
        style={{
          marginTop: hp(19),
          marginHorizontal: wp(17),
        }}>
        <Text
          style={{
            color: '#000000',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins600,
          }}>
          Promotions & Offers
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Promotions & Offers via Email
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Promotions & Offers via SMS
        </Text>
      </View>

      <View
        style={{
          marginHorizontal: wp(18),
          borderWidth: 1,
          borderColor: '#E7E7E7',
          marginTop: hp(22),
        }}
      />
      <View
        style={{
          marginTop: hp(23),
          marginHorizontal: wp(17),
        }}>
        <Text
          style={{
            color: '#000000',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins600,
          }}>
          Nearby Business Updates
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Nearby Services via SMS
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(17),
          flexDirection: 'row',
          marginTop: hp(15),
        }}>
        <CheckBoxComponent />
        <Text
          style={{
            color: 'black',
            fontSize: fontSize(15),
            fontFamily: fontFamily.poppins400,
            marginLeft: wp(15),
            lineHeight: fontSize(18),
          }}>
          Nearby Services via Emails
        </Text>
      </View>
      <View
        style={{
          marginHorizontal: wp(18),
          borderWidth: 1,
          borderColor: '#E7E7E7',
          marginTop: hp(22),
        }}
      />
    </SafeAreaView>
  );
};
export default CutomerEmailAlertScreen;
