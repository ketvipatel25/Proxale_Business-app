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

import React from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {hp, wp, fontSize, fontFamily} from '../../utils/helpers';
import GradientButton from '../../components/GradientButton';
import {SafeAreaView} from 'react-native-safe-area-context';
import {DragIcon, Images} from '../../assets';

const ContactDetailsScreen = () => {
  const [showModal, setShowModal] = React.useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      {/* Header */}
      <View
        style={{
          marginLeft: wp(17),
          marginTop: hp(14),
          flexDirection: 'row',
          alignItems: 'center',
        }}>
        <Image
          source={Images.back_icon}
          style={{width: wp(14), height: hp(14)}}
        />
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={{
              color: '#3A2B2B',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Update Profile Details
          </Text>
        </View>
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(30),
        }}>
        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#F2F2F2',
            marginTop: hp(15),
          }}></View>
        {/* Business Location */}
        <View style={{marginTop: hp(15), marginHorizontal: wp(17)}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Business Location
          </Text>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            marginTop: hp(12),
            justifyContent: 'center',
            borderRadius: 8,
            flexDirection: 'row',
            alignItems: 'center', // ✅ vertically center
            justifyContent: 'space-between', //
            paddingHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#818181',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Country
          </Text>
          <DragIcon />
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            borderRadius: 8,
            // top: hp(12),
            marginTop: hp(15),
            justifyContent: 'center',
            paddingHorizontal: wp(17),
          }}>
          <TextInput
            placeholder="Street Address"
            placeholderTextColor={'#818181'}
            style={{
              color: '#818181',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}></TextInput>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            borderRadius: 8,
            // top: hp(12),
            marginTop: hp(15),
            justifyContent: 'center',
            paddingHorizontal: wp(17),
          }}>
          <TextInput
            placeholder="Apt, Suit or Unit"
            placeholderTextColor={'#818181'}
            style={{
              color: '#818181',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}></TextInput>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            borderRadius: 8,
            // top: hp(12),
            marginTop: hp(15),
            justifyContent: 'center',
            paddingHorizontal: wp(17),
          }}>
          <TextInput
            placeholder="  City"
            placeholderTextColor={'#818181'}
            style={{
              color: '#818181',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}></TextInput>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: wp(17),
            marginTop: hp(15),
          }}>
          <View
            style={{
              width: wp(162),
              height: hp(44),
              borderWidth: 1,
              borderColor: '#CDCDCD',
              borderRadius: 8,
              justifyContent: 'center',
              paddingHorizontal: wp(17),
              flexDirection: 'row',
              alignItems: 'center', // ✅ vertically center
              justifyContent: 'space-between', //
            }}>
            <Text
              style={{
                color: '#818181',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
              }}>
              State
            </Text>
            <DragIcon />
          </View>

          <View
            style={{
              width: wp(162),
              height: hp(44),
              borderWidth: 1,
              borderColor: '#CDCDCD',
              borderRadius: 8,
              justifyContent: 'center',
              paddingHorizontal: wp(17),
            }}>
            <TextInput
              placeholder="Zip code"
              placeholderTextColor={'#818181'}
              style={{
                color: '#818181',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(14),
              }}></TextInput>
          </View>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(30),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(12),
            }}>
            Phone Number
          </Text>
        </View>

        <View
          style={{
            flexDirection: 'row',
            // justifyContent: 'space-between',
            marginHorizontal: wp(17),
            marginTop: hp(15),
          }}>
          <View
            style={{
              width: wp(104),
              height: hp(44),
              borderWidth: 1,
              borderColor: '#CDCDCD',
              borderRadius: 8,
              justifyContent: 'center',
              paddingHorizontal: wp(17),
              flexDirection: 'row',
              alignItems: 'center', // ✅ vertically center
              justifyContent: 'space-between', //
            }}>
            <Text
              style={{
                color: '#000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(15),
              }}>
              +91
            </Text>
            <DragIcon />
          </View>

          <View
            style={{
              width: wp(221),
              height: hp(44),
              borderWidth: 1,
              borderColor: '#CDCDCD',
              borderRadius: 8,
              justifyContent: 'center',
              paddingHorizontal: wp(17),
              marginLeft: wp(15),
            }}>
            <TextInput />
          </View>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(28),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(12),
            }}>
            Email Address
          </Text>
        </View>
        <View
          style={{
            // width: '100%',
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            borderRadius: 8,
            justifyContent: 'center',
            // paddingHorizontal: wp(17),
            marginHorizontal: wp(17),
          }}>
          <TextInput
            placeholder="Add Email Address"
            placeholderTextColor={'#818181'}
            style={{
              marginLeft: wp(17),
            }}
          />
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(28),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(12),
            }}>
            Website URL
          </Text>
        </View>
        <View
          style={{
            // width: '100%',
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            borderRadius: 8,
            justifyContent: 'center',
            paddingHorizontal: wp(17),
            marginHorizontal: wp(17),
          }}>
          <TextInput />
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(57),
          }}>
          <GradientButton title={'Save Changes'} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ContactDetailsScreen;
