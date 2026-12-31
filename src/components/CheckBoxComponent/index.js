

// import React, {useState} from 'react';
// import {
//   SafeAreaView,
//   Text,
//   TouchableOpacity,
//   View,
//   StyleSheet,
// } from 'react-native';
// import {fontFamily, fontSize} from '../../utils/helpers';
// import {colors} from '../../utils/colors';

// const CheckBoxComponent = () => {
//   const [isChecked, setIsChecked] = useState(false);

//   return (
//     <SafeAreaView style={styles.container}>
//       <TouchableOpacity
//         style={[styles.checkboxBase, isChecked && styles.checkboxChecked]}
//         onPress={() => setIsChecked(!isChecked)}
//         activeOpacity={0.7}>
//         {isChecked && <Text style={styles.checkmark}>✔</Text>}
//       </TouchableOpacity>

//       {/* <Text style={styles.label}>Make it default address</Text> */}
//     </SafeAreaView>
//   );
// };

// export default CheckBoxComponent;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     // padding: 20,
//   },
//   checkboxBase: {
//     width: 16,
//     height: 16,
//     borderRadius: 3,
//     borderWidth: 2,
//     borderColor: '#000000',
//     backgroundColor: 'transparent',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   checkboxChecked: {
//     backgroundColor: 'black ',
//   },
//   checkmark: {
//     color: 'white',
//     fontSize: 10,
//   },
//   label: {
//     marginLeft: 10,
//     fontSize: fontSize(16),
//     color: colors.pureBlack,
//     fontFamily: fontFamily.poppins400,
//   },
// });



import React, {useState} from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { fontFamily, hp, wp } from '../../utils/helpers';

const CheckBoxComponent = ({ children }) => {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <View style={styles.container}>
      {/* Checkbox */}
      <TouchableOpacity
        style={[styles.checkboxBase, isChecked && styles.checkboxChecked]}
        onPress={() => setIsChecked(!isChecked)}
        activeOpacity={0.7}
      >
        {isChecked && <Text style={styles.checkmark}>✔</Text>}
      </TouchableOpacity>

      {/* Label */}
      <View style={{ marginLeft: wp(0), flexShrink: 1 }}>
        {children}
      </View>
    </View>
  );
};

export default CheckBoxComponent;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start', // ✅ top-align checkbox with multi-line text
    // marginVertical: hp(5),
  },
  checkboxBase: {
    width: 16,
    height: 16,
    borderRadius: 3,
    borderWidth: 1,
    borderColor: '#0F52BA',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp(2), // aligns checkbox with first line
  },
  checkboxChecked: {
    backgroundColor: '#0F52BA',
  },
  checkmark: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
