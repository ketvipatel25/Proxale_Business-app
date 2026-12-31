// import React from "react";
// import { Text, View,TouchableOpacity } from "react-native";
// import LinearGradient from "react-native-linear-gradient";
// import { hp, wp, fontFamily, fontSize } from "../../utils/helpers";

// const CustomButton = ({
//   title,
//   onPress,
//   type = "filled", // "filled" or "outline"
//   colors = ["#0F52BA", "#8225AF"] // default gradient
// }) => {
//   if (type === "filled") {
//     // Filled Button with Gradient
//     return (
//       <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//         <LinearGradient
//           colors={colors}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={{
//             height: hp(50),
//             width: wp(300),
//             borderRadius: 25,
//             justifyContent: "center",
//             alignItems: "center",
//             alignSelf: "center",
//             marginVertical: hp(20),
//           }}
//         >
//           <Text
//             style={{
//               color: "#FFFFFF",
//               fontFamily: fontFamily.semiBold,
//               fontSize: 18,
//             }}
//           >
//             {title}
//           </Text>
//         </LinearGradient>
//       </TouchableOpacity>
//     );
//   }

//   // Outline Button (Only Border)
//   return (
//    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//   <LinearGradient
//     colors={colors}
//     start={{ x: 0, y: 0 }}
//     end={{ x: 1, y: 0 }}
//     style={{
//       height: hp(50),
//       width: wp(300),
//       borderRadius: 25,
//       padding: 2, //
//       alignSelf: "center",
//       marginVertical: hp(10),
//     }}
//   >
//     <View
//       style={{
//         flex: 1,
//         borderRadius: 25,
//         backgroundColor: "#fff",
//         justifyContent: "center",
//         alignItems: "center",
//       }}
//     >
//       <Text
//         style={{
//           color: "#000000",
//           fontFamily: fontFamily.semiBold,
//           fontSize: 18,
//         }}
//       >
//         {title}
//       </Text>
//     </View>
//   </LinearGradient>
// </TouchableOpacity>

//   );
// };

// export default CustomButton;

// import React from "react";
// import { Text, View, TouchableOpacity } from "react-native";
// import LinearGradient from "react-native-linear-gradient";
// import { hp, fontFamily, fontSize } from "../../utils/helpers";

// const CustomButton = ({
//   title,
//   onPress,
//   type = "filled",
//   colors = ["#0F52BA", "#8225AF"],
//   height = hp(50),   // pass custom height per screen
//   ratio = 6,         // width = height * ratio
//   textStyle = {},
//   buttonStyle = {},
// }) => {
//   // const dynamicWidth = height * ratio;
//   const dynamicWidth = "100%"
//   const radius = height / 2;

//   if (type === "filled") {
//     return (
//       <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//         <LinearGradient
//           colors={colors}
//           start={{ x: 0, y: 0 }}
//           end={{ x: 1, y: 0 }}
//           style={[
//             {
//               height: height,
//               width: dynamicWidth,
//               borderRadius: radius,
//               justifyContent: "center",
//               alignItems: "center",
//               alignSelf: "center",
//               // marginVertical: hp(20),
//             },
//             buttonStyle,
//           ]}
//         >
//           <Text
//             style={[
//               {
//                 color: "#FFFFFF",
//                 fontFamily: fontFamily.poppins400,
//                 fontSize: fontSize(16)
//               },
//               textStyle,
//             ]}
//           >
//             {title}
//           </Text>
//         </LinearGradient>
//       </TouchableOpacity>
//     );
//   }

//   // Outline Button
//   return (
//     <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
//       <LinearGradient
//         colors={colors}
//         start={{ x: 0, y: 0 }}
//         end={{ x: 1, y: 0 }}
//         style={[
//           {
//             height: height,
//             width: dynamicWidth,
//             borderRadius: radius,
//             padding: 2,
//             alignSelf: "center",
//             marginVertical: hp(10),
//           },
//           buttonStyle,
//         ]}
//       >
//         <View
//           style={{
//             flex: 1,
//             borderRadius: radius,
//             backgroundColor: "#fff",
//             justifyContent: "center",
//             alignItems: "center",
//           }}
//         >
//           <Text
//             style={[
//               {
//                 color: "#000000",
//                 fontFamily:fontFamily.poppins400,
//                 fontSize: fontSize(16)
//               },
//               textStyle,
//             ]}
//           >
//             {title}
//           </Text>
//         </View>
//       </LinearGradient>
//     </TouchableOpacity>
//   );
// };

// export default CustomButton;

import React from 'react';
import {Text, View, TouchableOpacity} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {hp, fontFamily, fontSize} from '../../utils/helpers';

const CustomButton = ({
  title,
  onPress,
  type = 'filled',
  colors = ['#0F52BA', '#8225AF'],
  height = hp(50),
  ratio = 6,
  textStyle = {},
  buttonStyle = {},
  disabled = false, // ✅ ADD THIS
}) => {
  const dynamicWidth = '100%';
  const radius = height / 2;

  const disabledColors = ['#E5E5E5', '#E5E5E5']; // ✅ Disabled gradient

  /* ================= FILLED BUTTON ================= */
  if (type === 'filled') {
    return (
      <TouchableOpacity
        onPress={!disabled ? onPress : null} // ✅ Prevent press
        activeOpacity={disabled ? 1 : 0.8}
        disabled={disabled} // ✅ IMPORTANT
        style={{opacity: disabled ? 0.5 : 1}} // ✅ Visual effect
      >
        <LinearGradient
          colors={disabled ? disabledColors : colors}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={[
            {
              height: height,
              width: dynamicWidth,
              borderRadius: radius,
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            },
            buttonStyle,
          ]}>
          <Text
            style={[
              {
                color: '#FFFFFF',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(16),
              },
              textStyle,
            ]}>
            {title}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  /* ================= OUTLINE BUTTON ================= */
  return (
    <TouchableOpacity
      onPress={!disabled ? onPress : null} // ✅ Prevent press
      activeOpacity={disabled ? 1 : 0.8}
      disabled={disabled} // ✅ IMPORTANT
      style={{opacity: disabled ? 0.5 : 1}}>
      <LinearGradient
        colors={disabled ? disabledColors : colors}
        start={{x: 0, y: 0}}
        end={{x: 1, y: 0}}
        style={[
          {
            height: height,
            width: dynamicWidth,
            borderRadius: radius,
            padding: 2,
            alignSelf: 'center',
            marginVertical: hp(10),
          },
          buttonStyle,
        ]}>
        <View
          style={{
            flex: 1,
            borderRadius: radius,
            backgroundColor: '#fff',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
          <Text
            style={[
              {
                color: disabled ? '#999999' : '#000000', // ✅ Disabled text
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(16),
              },
              textStyle,
            ]}>
            {title}
          </Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default CustomButton;
