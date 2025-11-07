// // File: src/components/SafeScreen.js
// import React from "react";
// import { SafeAreaView, StatusBar, Platform } from "react-native";

// const ScreenWrapper = ({ children, backgroundColor = "#FFFFFF" }) => {
//   return (
//     <SafeAreaView
//       style={{
//         flex: 1,
//         backgroundColor,
//         paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
//       }}
//     >
//       <StatusBar barStyle="dark-content" backgroundColor={backgroundColor} />
//       {children}
//     </SafeAreaView>
//   );
// };

// export default ScreenWrapper;

// src/components/ScreenWrapper.js

// import React from "react";
// import { SafeAreaView, StatusBar, View, Platform } from "react-native";

// const ScreenWrapper = ({ children, backgroundColor = "#FFFFFF" }) => {
//   const paddingTop = Platform.OS === "android" ? StatusBar.currentHeight : 0;

//   return (
//     <SafeAreaView style={{ flex: 1, backgroundColor }}>
//       <StatusBar
//         translucent
//         backgroundColor="transparent"
//         barStyle="dark-content"
//       />
//       <View style={{ flex: 1, paddingTop }}>{children}</View>
//     </SafeAreaView>
//   );
// };

// export default ScreenWrapper;



import React from "react";
import { SafeAreaView, StatusBar, View, Platform } from "react-native";

const ScreenWrapper = ({ children, backgroundColor = "#FFFFFF" }) => {
  const isAndroid = Platform.OS === "android";
  const paddingTop = isAndroid ? StatusBar.currentHeight || 0 : 0;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor }}>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
      <View style={{ flex: 1, paddingTop }}>{children}</View>
    </SafeAreaView>
  );
};

export default ScreenWrapper;




// // File: src/components/SafeScreen.js
// import React from "react";
// import { SafeAreaView, StatusBar, Platform, useColorScheme } from "react-native";

// const ScreenWrapper = ({ children, backgroundColor = "#FFFFFF" }) => {
//   // Detect system mode
//   const isDarkMode = useColorScheme() === "dark";

//   return (
//     <SafeAreaView
//       style={{
//         flex: 1,
//         backgroundColor,
//         paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
//       }}
//     >
//       {/* ✅ Dark mode → light text, Light mode → dark text */}
//       <StatusBar
//         barStyle={isDarkMode ? "light-content" : "dark-content"}
//         backgroundColor={backgroundColor}
//       />
//       {children}
//     </SafeAreaView>
//   );
// };

// export default ScreenWrapper;

