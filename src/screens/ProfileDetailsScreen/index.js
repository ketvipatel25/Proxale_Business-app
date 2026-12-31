import React, {useState} from 'react';
import {
  Text,
  TextInput,
  View,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {fontSize, hp, wp} from '../../utils/helpers';
import GradientButton from '../../components/GradientButton';
import {SafeAreaView} from 'react-native-safe-area-context';
import {DragIcon, Images} from '../../assets';
import {fontFamily} from '../../utils/helpers';
const ProfileDetailsScreen = () => {
  const [showMore, setShowMore] = useState(false);

  const fullText = `At Star Studio, we believe that every moment is a story waiting to be told. As a dedicated videography and photography studio, we are passionate about capturing the essence of your special moments with creativity, precision, and a keen eye for detail.`;

  const shortText = fullText.slice(0, 201) + '...';
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <ScrollView contentContainerStyle={{paddingBottom: hp(30)}}>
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
        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#F2F2F2',
            marginTop: hp(15),
          }}></View>
        <View
          style={{
            marginTop: hp(15),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Display Business Name
          </Text>
        </View>

        <View
          style={{
            // width:"100%",
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            top: hp(12),
            borderRadius: 8,
          }}>
          <TextInput
            placeholder="Star Studio  Pvt. Ltd."
            placeholderTextColor={'#000000'}
            style={{
              color: '#000000',
              left: wp(12),
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}
          />
        </View>

        <View
          style={{
            marginTop: hp(27),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Business Type
          </Text>
        </View>

        <View
          style={{
            // width:"100%",
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            top: hp(12),
            flexDirection: 'row',
            alignItems: 'center', // ✅ vertically center
            justifyContent: 'space-between', // ✅ space between items
            paddingHorizontal: wp(6),
            borderRadius: 8,
          }}>
          <Text
            style={{
              color: '#818181',
              left: wp(11),
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Select
          </Text>
          <View>
            <DragIcon />
          </View>
        </View>

        <View
          style={{
            marginTop: hp(27),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Business Category
          </Text>
        </View>

        <View
          style={{
            // width:"100%",
            marginHorizontal: wp(17),
            height: hp(44),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            top: hp(12),
            borderRadius: 8,
            flexDirection: 'row',
            alignItems: 'center', // ✅ vertically center
            justifyContent: 'space-between', // ✅ space between items
            paddingHorizontal: wp(6),
          }}>
          <Text
            style={{
              color: '#818181',
              left: wp(11),
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Select
          </Text>
          <View>
            <DragIcon />
          </View>
        </View>

        <View
          style={{
            marginTop: hp(27),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Business Description
          </Text>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            height: hp(301),
            borderWidth: 1,
            borderColor: '#CDCDCD',
            top: hp(12),
            paddingHorizontal: wp(17),
            paddingVertical: hp(16),
            borderRadius: 8,
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14.5),
              lineHeight: 27,
            }}>
            At Star Studio, we believe that every moment is a story waiting to
            be told. As a dedicated videography and photography studio, we are
            passionate about capturing the essence of your special moments with
            creativity, precision, and a keen eye for detail.
          </Text>
        </View>

        {/* <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginHorizontal: wp(39),
            marginTop: hp(40),
            justifyContent: 'space-between',
            // position:"absolute",
            // backgroundColor:'red',
            // top:hp(38),
            // bottom:hp(33)
          }}>
          <GradientButton
            type="outfill"
            title={'Not Now'}
            buttonStyle={{width: wp(98)}}
            textStyle={{fontWeight: '700'}}
          />

          <GradientButton
            type="filled"
            title={'Submit'}
            buttonStyle={{width: wp(178)}}
            textStyle={{fontWeight: '700', fontSize: fontSize(14)}}
          />
        </View> */}
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(30),
          }}>
          <GradientButton title={'Save Changes'} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default ProfileDetailsScreen;

// import React, {useState} from 'react';
// import {
//   Text,
//   TextInput,
//   View,
//   TouchableOpacity,
//   ScrollView,
//   Modal,
//   Image,
// } from 'react-native';
// import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
// import GradientButton from '../../components/GradientButton';
// import {SafeAreaView} from 'react-native-safe-area-context';
// import {useNavigation} from '@react-navigation/native';
// import {Images} from '../../assets';
// // import { Image } from 'react-native-svg';

// const ProfileDetailsScreen = () => {
//   const navigation = useNavigation();
//   const [showMore, setShowMore] = useState(false);
//   const [showModal, setShowModal] = useState(false);

//   const fullText = `At Star Studio, we believe that every moment is a story waiting to be told. As a dedicated videography and photography studio, we are passionate about capturing the essence of your special moments with creativity, precision, and a keen eye for detail.`;
//   const shortText = fullText.slice(0, 201) + '...';

//   return (
//     <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
//       <ScrollView contentContainerStyle={{paddingBottom: hp(30)}}>
//         {/* Header */}
//         {/* <View style={{ marginTop: hp(37), alignItems: "center" }}>
//           <Text style={{ color: "#0F52BA", fontSize: fontSize(24), fontFamily:fontFamily.poppins400 }}>
//             Update Profile Details
//           </Text>
//         </View> */}
//         <View
//           style={{
//             marginLeft: wp(17),
//             marginTop: hp(14),
//             flexDirection: 'row',
//             alignItems: 'center',
//           }}>
//           <Image
//             source={Images.back_icon}
//             style={{width: wp(14), height: hp(14)}}
//           />
//           <View style={{flex: 1, alignItems: 'center'}}>
//             <Text
//               style={{
//                 color: '#3A2B2B',
//                 fontSize: fontSize(14),
//                 fontFamily: fontFamily.poppins400,
//               }}>
//               Update Profile Details
//             </Text>
//           </View>
//         </View>
//         <View
//           style={{
//             width: '100%',
//             borderWidth: 1,
//             borderColor: '#F2F2F2',
//             marginTop: hp(15),
//           }}></View>
//         {/* Form fields */}
//         {[
//           'Display Business Name',
//           'Business Type',
//           'Business Category',
//           'Business Description',
//         ].map((label, index) => (
//           <View key={index}>
//             <View style={{marginTop: hp(15), marginHorizontal: wp(17)}}>
//               <Text
//                 style={{
//                   color: '#000',
//                   fontSize: fontSize(14),
//                   fontFamily: fontFamily.poppins400,
//                 }}>
//                 {label}
//               </Text>
//             </View>

//             <View
//               style={{
//                 marginHorizontal: wp(17),
//                 height: index === 3 ? (showMore ? 'auto' : hp(242)) : hp(44),
//                 borderWidth: 1,
//                 borderColor: '#CDCDCD',
//                 borderRadius: 8,
//                 top: hp(12),
//                 paddingHorizontal: index === 3 ? wp(11) : 0,
//                 paddingVertical: index === 3 ? hp(10) : 0,
//               }}>
//               {index !== 3 ? (
//                 <TextInput
//                   placeholder={
//                     label === 'Display Business Name'
//                       ? 'Star Studio Pvt. Ltd.'
//                       : label === 'Business Type'
//                       ? 'Photography Studio'
//                       : 'Studio'
//                   }
//                   placeholderTextColor="#000"
//                   style={{
//                     color: '#000',
//                     left: wp(11),
//                     fontSize: fontSize(14),
//                     fontFamily: fontFamily.poppins400,
//                   }}
//                 />
//               ) : (
//                 <>
//                   <Text
//                     style={{
//                       color: '#000',
//                       fontSize: fontSize(16),
//                       fontFamily: fontFamily.poppins400,
//                       lineHeight: 26,
//                     }}>
//                     {showMore ? fullText : shortText}
//                   </Text>
//                   <TouchableOpacity onPress={() => setShowMore(!showMore)}>
//                     <Text
//                       style={{
//                         color: '#007AFF',
//                         fontSize: fontSize(14),
//                         fontFamily: fontFamily.poppins400,
//                         marginTop: hp(5),
//                       }}>
//                       {showMore ? 'Read Less' : 'Read More'}
//                     </Text>
//                   </TouchableOpacity>
//                 </>
//               )}
//             </View>
//           </View>
//         ))}

//         {/* Buttons */}
//         <View
//           style={{
//             flexDirection: 'row',
//             alignItems: 'center',
//             marginHorizontal: wp(39),
//             marginTop: hp(40),
//             justifyContent: 'space-between',
//             // backgroundColor:"pink"
//           }}>
//           <GradientButton
//             type="outfill"
//             title="Not Now"
//             buttonStyle={{width: wp(150)}}
//             textStyle={{
//               fontFamily: fontFamily.poppins500,
//               fontSize: fontSize(14),
//             }}
//           />
//           <GradientButton
//             type="filled"
//             title="Submit"
//             buttonStyle={{width: wp(150)}}
//             textStyle={{
//               fontSize: fontSize(14),
//               fontFamily: fontFamily.poppins600,
//             }}
//             onPress={() => setShowModal(true)} // ✅ show modal on click
//           />
//         </View>
//       </ScrollView>

//       {/* Modal */}
//       <Modal
//         visible={showModal}
//         transparent
//         animationType="fade"
//         onRequestClose={() => setShowModal(false)}>
//         <TouchableOpacity
//           style={{
//             flex: 1,
//             backgroundColor: 'rgba(0,0,0,0.3)',
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}
//           activeOpacity={1}
//           onPress={() => setShowModal(false)}>
//           <View
//             style={{
//               width: 340,
//               height: 264,
//               backgroundColor: '#fff',
//               borderRadius: 12,
//               // padding: 20,
//               // justifyContent: "space-between",
//               shadowColor: '#000',
//               shadowOffset: {width: 0, height: 2},
//               shadowOpacity: 0.3,
//               // shadowRadius: 4,
//               // elevation: 5,
//             }}>
//             <View
//               style={{
//                 marginTop: hp(60),
//                 // marginHorizontal:wp(77),
//                 alignItems: 'center',
//               }}>
//               <Text
//                 style={{
//                   color: '#000000',
//                   fontSize: fontSize(19),
//                   fontFamily: fontFamily.poppins400,
//                 }}>
//                 Are you sure want
//               </Text>

//               <Text
//                 style={{
//                   color: '#000000',
//                   fontSize: fontSize(12),
//                   fontFamily: fontFamily.poppins400,
//                   lineHeight: 28,
//                 }}>
//                 Hide Your Profile?
//               </Text>
//             </View>
//             <View
//               style={{
//                 position: 'absolute',
//                 bottom: hp(50),
//                 left: wp(34),
//                 right: wp(34),
//                 flexDirection: 'row',
//                 alignItems: 'center',
//                 justifyContent: 'space-between',
//                 // backgroundColor:"pink"
//               }}>
//               <GradientButton
//                 title={'Not Now'}
//                 type="outfill"
//                 buttonStyle={{width: wp(126)}}
//                 onPress={() => console.log('Not Now pressed')}
//               />

//               <GradientButton
//                 title={'Yes, Delete'}
//                 type="filled"
//                 buttonStyle={{width: wp(126)}}
//                 onPress={() => console.log('Delete pressed')}
//                 // textStyle={{fontSize:fontSize(16)}}
//               />
//             </View>
//           </View>
//         </TouchableOpacity>
//       </Modal>
//     </SafeAreaView>
//   );
// };

// export default ProfileDetailsScreen;
