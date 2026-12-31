// import React, { useState } from "react";
// import {
//   Image,
//   Text,
//   View,
//   TextInput,
//   StatusBar,
//   Platform,
//   TouchableOpacity,
// } from "react-native";
// import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
// import { Images } from "../../assets";
// import { useNavigation } from "@react-navigation/native";
// import { SafeAreaView } from "react-native-safe-area-context";
// import { colors } from "../../utils/colors";
// const CustomerLoginDetailsScreen = () => {
//   const navigation = useNavigation();
//   // State for editing mode
//   const [isEditingEmail, setIsEditingEmail] = useState(false);
//   const [isEditingPassword, setIsEditingPassword] = useState(false);
//   const [isEditingMobile, setIsEditingMobile] = useState(false);

//   // State for values
//   const [email, setEmail] = useState("star******@gmail.com");
//   const [password, setPassword] = useState("**********");
//   const [mobile, setMobile] = useState("******842");

//   return (
// <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
//         {/* Header */}
//         <View
//           style={{
//             marginHorizontal: wp(22),
//             marginTop: hp(15),
//             flexDirection: "row",
//             alignItems: "center",
//           }}
//         >
//           <TouchableOpacity onPress={()=>navigation.goBack()}>
//           <Image
//             source={Images.back_icon}
//             style={{ width: 14, height: 14, resizeMode: "contain" }}
//           />
//           </TouchableOpacity>
//           <View style={{ flex: 1, alignItems: "center" }}>
//             <Text
//               style={{
//                 color: "#000000",
//                 fontSize: fontSize(14),
//                 fontFamily:fontFamily.poppins400
//               }}
//             >
//               Login Details
//             </Text>
//           </View>
//         </View>

//         <View
//           style={{
//             width: "100%",
//             borderWidth: 1,
//             borderColor: "#F2F2F2",
//             marginTop: hp(15),
//           }}
//         />

//         {/* Email Field */}
//         <View style={{ marginTop: hp(23), marginHorizontal: wp(17) }}>
//           <Text
//             style={{
//               fontSize: fontSize(12),
//               color: "#000000",
//              fontFamily:fontFamily.poppins400
//             }}
//           >
//             Email
//           </Text>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               justifyContent: "space-between",
//               top: hp(11),
//             }}
//           >
//             {isEditingEmail ? (
//               <TextInput
//                 value={email.replace(/\*/g, "")}
//                 onChangeText={setEmail}
//                 onBlur={() => setIsEditingEmail(false)}
//                 autoFocus
//                 style={{
//                  fontSize: fontSize(17),
//                   fontWeight: "700",
//                   color: "#000000",
//                   flex: 1,
//                 }}
//               />
//             ) : (
//               <Text
//                 style={{
//                   fontSize: fontSize(16),
//                   color: "#000000",
//                   fontFamily:fontFamily.poppins600
//                 }}
//               >
//                 {email}
//               </Text>
//             )}

//             {!isEditingEmail && (
//               <TouchableOpacity onPress={() => setIsEditingEmail(true)}>
//                 <Image
//                   source={Images.edit_icon}
//                   style={{ width: hp(15.27), height: hp(15.27), resizeMode: "contain" }}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>

//           <View
//             style={{
//               width: "100%",
//               borderColor: "#E7E7E7",
//               borderWidth: 1,
//               marginTop: hp(20),
//             }}
//           />
//         </View>

//         {/* Password Field */}
//         <View style={{ marginTop: hp(23), marginHorizontal: wp(17) }}>
//           <Text
//             style={{
//               fontSize: fontSize(12),
//               color: "#000000",
//               fontFamily:fontFamily.poppins400
//             }}
//           >
//             Password
//           </Text>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               justifyContent: "space-between",
//               top: hp(11),
//             }}
//           >
//             {isEditingPassword ? (
//               <TextInput
//                 value={password.replace(/\*/g, "")}
//                 onChangeText={setPassword}
//                 onBlur={() => setIsEditingPassword(false)}
//                 secureTextEntry
//                 autoFocus
//                 style={{
//                   fontSize: fontSize(16),
//                   fontFamily:fontFamily.poppins600,
//                   color: "#000000",
//                   flex: 1,
//                 }}
//               />
//             ) : (
//               <Text
//                 style={{
//                   fontSize: fontSize(16),
//                   color: "#000000",
//                   fontFamily:fontFamily.poppins600,
//                 }}
//               >
//                 {password}
//               </Text>
//             )}

//             {!isEditingPassword && (
//               <TouchableOpacity onPress={() => setIsEditingPassword(true)}>
//                 <Image
//                   source={Images.edit_icon}
//                   style={{  width: hp(15.27), height: hp(15.27),  resizeMode: "contain" }}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>

//           <View
//             style={{
//               width: "100%",
//               borderColor: "#E7E7E7",
//               borderWidth: 1,
//               marginTop: hp(20),
//             }}
//           />
//         </View>

//         {/* Mobile Field */}
//         <View style={{ marginTop: hp(24), marginHorizontal: wp(17) }}>
//           <Text
//             style={{
//               fontSize: fontSize(12),
//               color: "#000000",
//               fontFamily:fontFamily.poppins400,
//             }}
//           >
//             Mobile Number
//           </Text>

//           <View
//             style={{
//               flexDirection: "row",
//               alignItems: "center",
//               justifyContent: "space-between",
//               top: hp(11),
//             }}
//           >
//             {isEditingMobile ? (
//               <TextInput
//                 value={mobile.replace(/\*/g, "")}
//                 onChangeText={setMobile}
//                 onBlur={() => setIsEditingMobile(false)}
//                 keyboardType="number-pad"
//                 autoFocus
//                 style={{
//                   fontSize: fontSize(16),
//                    fontFamily:fontFamily.poppins600,
//                   color: "#000000",
//                   flex: 1,
//                 }}
//               />
//             ) : (
//               <Text
//                 style={{
//                   fontSize: fontSize(16),
//                   color: "#000000",
//                    fontFamily:fontFamily.poppins600,
//                 }}
//               >
//                 {mobile}
//               </Text>
//             )}

//             {!isEditingMobile && (
//               <TouchableOpacity onPress={() => setIsEditingMobile(true)}>
//                 <Image
//                   source={Images.edit_icon}
//                   style={{ width: hp(15.27), height: hp(15.27),  resizeMode: "contain" }}
//                 />
//               </TouchableOpacity>
//             )}
//           </View>

//           <View
//             style={{
//               width: "100%",
//               borderColor: "#E7E7E7",
//               borderWidth: 1,
//               marginTop: hp(20),
//             }}
//           />
//         </View>
//       </SafeAreaView>
//   );
// };

// export default CustomerLoginDetailsScreen;

import React, {useState} from 'react';
import {
  Image,
  Text,
  View,
  TextInput,
  Modal,
  StatusBar,
  Platform,
  TouchableOpacity,
} from 'react-native';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import {Images, RightIcon} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../utils/colors';
import {KeyboardAvoidingView} from 'react-native';
import GradientButton from '../../components/GradientButton';

const LoginDetailsScreen = () => {
  const navigation = useNavigation();
  // State for editing mode
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [isEditingMobile, setIsEditingMobile] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  // State for values
  const [email, setEmail] = useState('star******@gmail.com');
  const [password, setPassword] = useState('**********');
  const [mobile, setMobile] = useState('******842');
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [tempEmail, setTempEmail] = useState(email);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswordSuccessModal, setShowPasswordSuccessModal] =
    useState(false);
  const [newMobile, setNewMobile] = useState('');
  const [showMobileOtpModal, setShowMobileOtpModal] = useState(false);
  const [showMobileModal, setShowMobileModal] = useState(false);
  // const [showMobileOtpModal, setShowMobileOtpModal] = useState(false);
  const [showMobileSuccessModal, setShowMobileSuccessModal] = useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      {/* Header */}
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
            Login Details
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

      {/* Email Field */}
      <View style={{marginTop: hp(23), marginHorizontal: wp(17)}}>
        <Text
          style={{
            fontSize: fontSize(12),
            color: '#000000',
            fontFamily: fontFamily.poppins400,
          }}>
          Email
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            top: hp(11),
          }}>
          {isEditingEmail ? (
            <TextInput
              value={email.replace(/\*/g, '')}
              onChangeText={setEmail}
              onBlur={() => setIsEditingEmail(false)}
              autoFocus
              style={{
                fontSize: fontSize(17),
                fontWeight: '700',
                color: '#000000',
                flex: 1,
              }}
            />
          ) : (
            <Text
              style={{
                fontSize: fontSize(16),
                color: '#000000',
                fontFamily: fontFamily.poppins600,
              }}>
              {email}
            </Text>
          )}

          {!isEditingEmail && (
            // <TouchableOpacity onPress={() => setIsEditingEmail(true)}>
            <TouchableOpacity
              onPress={() => {
                setTempEmail(email.replace(/\*/g, ''));
                setShowEmailModal(true);
              }}>
              <Image
                source={Images.edit_icon}
                style={{
                  width: hp(15.27),
                  height: hp(15.27),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
          )}
        </View>
        <Modal
          transparent
          visible={showEmailModal}
          animationType="slide"
          onRequestClose={() => setShowEmailModal(false)}>
          <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(425),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <View
                  style={{
                    marginTop: hp(41),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Update Email
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(46),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Current Email
                  </Text>
                </View>
                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    marginTop: hp(24),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Current Email
                  </Text>
                </View>
                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: hp(33),
                    marginHorizontal: wp(39),
                  }}>
                  <GradientButton
                    type="outfill"
                    title={'Not Now'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                  />
                  <GradientButton
                    type="filled"
                    title={'Submit'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                    onPress={() => {
                      setShowEmailModal(false); // close email modal
                      setTimeout(() => {
                        setShowOtpModal(true); // open otp modal
                      }, 300); // small delay for smooth animation
                    }}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
        <Modal
          transparent
          visible={showOtpModal}
          animationType="slide"
          onRequestClose={() => setShowOtpModal(false)}>
          <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(373),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <View
                  style={{
                    marginTop: hp(33),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Verification Code
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(17),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    code sent on
                    <Text
                      style={{
                        fontSize: fontSize(12),
                        fontFamily: fontFamily.poppins400,
                        color: '#8225AF',
                      }}>
                      roh******tel@gmail.com
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginHorizontal: wp(65),
                    marginTop: hp(44),
                  }}>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                </View>
                <View
                  style={{
                    // marginHorizontal: wp(38),
                    alignItems: 'center',
                    marginTop: hp(38),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Resend
                    <Text
                      style={{
                        fontSize: fontSize(14),
                        fontFamily: fontFamily.poppins400,
                        color: '#8225AF',
                      }}>
                      in 57 sec
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(37),
                  }}>
                  <GradientButton
                    title={'Confirm'}
                    buttonStyle={{width: wp(150)}}
                    textStyle={{fontSize: fontSize(14)}}
                    onPress={() => {
                      setShowOtpModal(false); // close OTP modal
                      setTimeout(() => {
                        setShowSuccessModal(true); // open final modal
                      }, 300);
                    }}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
        <Modal
          transparent
          visible={showSuccessModal}
          animationType="fade"
          onRequestClose={() => setShowSuccessModal(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                width: '100%',
                height: hp(252),
                backgroundColor: '#fff',
                borderRadius: 21,
                // paddingVertical: hp(40),
                // alignItems: 'center',
              }}>
              <View
                style={{
                  marginTop: hp(36),
                  alignItems: 'center',
                }}>
                <RightIcon />
              </View>
              <View
                style={{
                  marginTop: hp(35),
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(18),
                  }}>
                  Email has been updarted
                </Text>
              </View>
              <View
                style={{
                  marginTop: hp(35),
                }}>
                <GradientButton
                  buttonStyle={{width: wp(91)}}
                  title={'Ok'}
                  textStyle={{fontSize: fontSize(14)}}
                />
              </View>
            </View>
          </View>
        </Modal>

        <View
          style={{
            width: '100%',
            borderColor: '#E7E7E7',
            borderWidth: 1,
            marginTop: hp(20),
          }}
        />
      </View>

      {/* Password Field */}
      <View style={{marginTop: hp(23), marginHorizontal: wp(17)}}>
        <Text
          style={{
            fontSize: fontSize(12),
            color: '#000000',
            fontFamily: fontFamily.poppins400,
          }}>
          Password
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            top: hp(11),
          }}>
          {isEditingPassword ? (
            <TextInput
              value={password.replace(/\*/g, '')}
              onChangeText={setPassword}
              onBlur={() => setIsEditingPassword(false)}
              secureTextEntry
              autoFocus
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
                flex: 1,
              }}
            />
          ) : (
            <Text
              style={{
                fontSize: fontSize(16),
                color: '#000000',
                fontFamily: fontFamily.poppins600,
              }}>
              {password}
            </Text>
          )}

          {!isEditingPassword && (
            // <TouchableOpacity onPress={() => setIsEditingPassword(true)}>
            <TouchableOpacity onPress={() => setShowPasswordModal(true)}>
              <Image
                source={Images.edit_icon}
                style={{
                  width: hp(15.27),
                  height: hp(15.27),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
          )}
        </View>
        <Modal
          transparent
          visible={showPasswordModal}
          animationType="slide"
          onRequestClose={() => setShowPasswordModal(false)}>
          <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(480),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <View
                  style={{
                    marginTop: hp(32),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(18),
                    }}>
                    Update Password
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(40),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Enter Current Password
                  </Text>
                </View>

                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    marginTop: hp(24),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    New Password
                  </Text>
                </View>

                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    marginTop: hp(24),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Confirm Password
                  </Text>
                </View>

                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: hp(20),
                    marginHorizontal: wp(39),
                  }}>
                  <GradientButton
                    type="outfill"
                    title={'Not Now'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                    onPress={() => setShowPasswordModal(false)}
                  />
                  <GradientButton
                    type="filled"
                    title={'Submit'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                    // onPress={() => setShowPasswordModal(false)}\
                    onPress={() => {
                      setShowPasswordModal(false); // close password modal
                      setTimeout(() => {
                        setShowPasswordSuccessModal(true); // open success modal
                      }, 300);
                    }}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
        <Modal
          transparent
          visible={showPasswordSuccessModal}
          animationType="fade"
          onRequestClose={() => setShowPasswordSuccessModal(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                width: '100%',
                height: hp(252),
                backgroundColor: '#fff',
                borderRadius: 21,
                // alignItems: 'center',
              }}>
              <View
                style={{
                  alignItems: 'center',
                  marginTop: hp(36),
                }}>
                <RightIcon />
              </View>
              <View
                style={{
                  marginTop: hp(35),
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    fontSize: fontSize(18),
                    fontFamily: fontFamily.poppins400,
                    color: '#000',
                  }}>
                  Password has been changed
                </Text>
              </View>
              <View
                style={{
                  marginTop: hp(35),
                }}>
                <GradientButton
                  title={'Login Again'}
                  buttonStyle={{width: wp(165)}}
                  textStyle={{fontSize: fontSize(14)}}
                />
              </View>
            </View>
          </View>
        </Modal>

        <View
          style={{
            width: '100%',
            borderColor: '#E7E7E7',
            borderWidth: 1,
            marginTop: hp(20),
          }}
        />
      </View>

      {/* Mobile Field */}
      <View style={{marginTop: hp(24), marginHorizontal: wp(17)}}>
        <Text
          style={{
            fontSize: fontSize(12),
            color: '#000000',
            fontFamily: fontFamily.poppins400,
          }}>
          Mobile Number
        </Text>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            top: hp(11),
          }}>
          {isEditingMobile ? (
            <TextInput
              value={mobile.replace(/\*/g, '')}
              onChangeText={setMobile}
              onBlur={() => setIsEditingMobile(false)}
              keyboardType="number-pad"
              autoFocus
              style={{
                fontSize: fontSize(16),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
                flex: 1,
              }}
            />
          ) : (
            <Text
              style={{
                fontSize: fontSize(16),
                color: '#000000',
                fontFamily: fontFamily.poppins600,
              }}>
              {mobile}
            </Text>
          )}

          {!isEditingMobile && (
            // <TouchableOpacity onPress={() => setIsEditingMobile(true)}>
            <TouchableOpacity
              onPress={() => {
                setNewMobile(mobile.replace(/\*/g, ''));
                setShowMobileModal(true);
              }}>
              <Image
                source={Images.edit_icon}
                style={{
                  width: hp(15.27),
                  height: hp(15.27),
                  resizeMode: 'contain',
                }}
              />
            </TouchableOpacity>
          )}
        </View>
        <Modal
          transparent
          visible={showMobileModal}
          animationType="slide"
          onRequestClose={() => setShowMobileModal(false)}>
          <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            {/* <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(380),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <Text
                  style={{
                    marginTop: hp(30),
                    textAlign: 'center',
                    fontSize: fontSize(18),
                    fontFamily: fontFamily.poppins500,
                    color: '#000',
                  }}>
                  Update Mobile Number
                </Text>

      
                <View style={{marginTop: hp(40), marginHorizontal: wp(39)}}>
                  <Text style={{fontSize: fontSize(13)}}>
                    New Mobile Number
                  </Text>
                  <TextInput
                    value={newMobile}
                    onChangeText={setNewMobile}
                    keyboardType="number-pad"
                    maxLength={10}
                    style={{
                      borderWidth: 1,
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      height: hp(50),
                      paddingHorizontal: wp(14),
                      marginTop: hp(7),
                      fontSize: fontSize(15),
                      color: '#000',
                    }}
                  />
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: hp(40),
                    marginHorizontal: wp(39),
                  }}>
                  <GradientButton
                    type="outfill"
                    title="Cancel"
                    buttonStyle={{width: wp(130)}}
                    onPress={() => setShowMobileModal(false)}
                  />

                  <GradientButton
                    title="Submit"
                    buttonStyle={{width: wp(130)}}
                    onPress={() => {
                      setShowMobileModal(false);
                    }}
                  />
                </View>
              </View>
            </View> */}
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(425),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <View
                  style={{
                    marginTop: hp(41),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Update Mobile Number
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(46),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Current Mobile Number
                  </Text>
                </View>
                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    marginTop: hp(24),
                    marginLeft: wp(39),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(13),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    New Mobile Number
                  </Text>
                </View>
                <View
                  style={{
                    borderColor: '#CDCDCD',
                    borderWidth: 1,
                    // width: '100%',
                    height: hp(50),
                    borderRadius: 10,
                    marginHorizontal: wp(39),
                    marginTop: hp(7),
                  }}>
                  <TextInput
                    style={{
                      paddingHorizontal: wp(14.41),
                      color: '#000',
                      fontFamily: fontFamily.poppins400,
                      fontSize: fontSize(15),
                    }}
                  />
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginTop: hp(33),
                    marginHorizontal: wp(39),
                  }}>
                  <GradientButton
                    type="outfill"
                    title={'Not Now'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                  />
                  <GradientButton
                    type="filled"
                    title={'Submit'}
                    buttonStyle={{width: wp(136.65)}}
                    textStyle={{fontSize: fontSize(14)}}
                    onPress={() => {
                      setShowMobileModal(false); // close mobile modal
                      setTimeout(() => {
                        setShowMobileOtpModal(true); // open OTP modal
                      }, 300); // smooth transition
                    }}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
        <Modal
          transparent
          visible={showMobileOtpModal}
          animationType="slide"
          onRequestClose={() => setShowMobileOtpModal(false)}>
          <KeyboardAvoidingView
            style={{flex: 1}}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
            <View
              style={{
                flex: 1,
                backgroundColor: 'rgba(0,0,0,0.5)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <View
                style={{
                  width: '100%',
                  height: hp(373),
                  backgroundColor: '#fff',
                  borderRadius: 21,
                }}>
                <View
                  style={{
                    marginTop: hp(33),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Verification Code
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(17),
                    alignItems: 'center',
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    code sent on
                    <Text
                      style={{
                        fontSize: fontSize(12),
                        fontFamily: fontFamily.poppins400,
                        color: '#8225AF',
                      }}>
                      123********
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginHorizontal: wp(65),
                    marginTop: hp(44),
                  }}>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                  <View
                    style={{
                      width: wp(50),
                      height: hp(50),
                      borderColor: '#CDCDCD',
                      borderRadius: 10,
                      borderWidth: 1,
                    }}>
                    <TextInput
                      style={{
                        color: '#000',
                        fontFamily: fontFamily.poppins400,
                        fontSize: fontSize(18),
                      }}
                    />
                  </View>
                </View>
                <View
                  style={{
                    // marginHorizontal: wp(38),
                    alignItems: 'center',
                    marginTop: hp(38),
                  }}>
                  <Text
                    style={{
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      color: '#000',
                    }}>
                    Resend
                    <Text
                      style={{
                        fontSize: fontSize(14),
                        fontFamily: fontFamily.poppins400,
                        color: '#8225AF',
                      }}>
                      in 57 sec
                    </Text>
                  </Text>
                </View>
                <View
                  style={{
                    marginTop: hp(37),
                  }}>
                  <GradientButton
                    title={'Confirm'}
                    buttonStyle={{width: wp(150)}}
                    textStyle={{fontSize: fontSize(14)}}
                    onPress={() => {
                      setShowMobileOtpModal(false); // close OTP modal
                      setTimeout(() => {
                        setShowMobileSuccessModal(true); // open success modal
                      }, 300);
                    }}
                  />
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
        <Modal
          transparent
          visible={showMobileSuccessModal}
          animationType="fade"
          onRequestClose={() => setShowMobileSuccessModal(false)}>
          <View
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.5)',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
            <View
              style={{
                width: '100%',
                height: hp(252),
                backgroundColor: '#fff',
                borderRadius: 21,
                // paddingVertical: hp(40),
                // alignItems: 'center',
              }}>
              <View
                style={{
                  marginTop: hp(36),
                  alignItems: 'center',
                }}>
                <RightIcon />
              </View>
              <View
                style={{
                  marginTop: hp(35),
                  alignItems: 'center',
                }}>
                <Text
                  style={{
                    color: '#000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(18),
                  }}>
                  Mobile Number has been updarted
                </Text>
              </View>
              <View
                style={{
                  marginTop: hp(35),
                }}>
                <GradientButton
                  buttonStyle={{width: wp(91)}}
                  title={'Ok'}
                  textStyle={{fontSize: fontSize(14)}}
                />
              </View>
            </View>
          </View>
        </Modal>

        <View
          style={{
            width: '100%',
            borderColor: '#E7E7E7',
            borderWidth: 1,
            marginTop: hp(20),
          }}
        />
      </View>
    </SafeAreaView>
  );
};

export default LoginDetailsScreen;
