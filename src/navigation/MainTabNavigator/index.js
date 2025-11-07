

  {/* last final*/}



//   import React, { useEffect, useState } from "react";
//   import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
//   import { View, Image, Text, } from "react-native";
//   import MaskedView from "@react-native-masked-view/masked-view";
//   import LinearGradient from "react-native-linear-gradient";
//   import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
//   import { createNativeStackNavigator } from '@react-navigation/native-stack';

//   import { Images } from "../../assets";
//   import HomeScreen from "../../screens/HomeScreen";
//   import SearchScreen from "../../screens/SearchScreen";
//   import ChatScreen from "../../screens/ChatScreen";
//   import BookingScreen from "../../screens/BookingScreen";
//   import ProfileScreen from "../../screens/ProfileScreen";
//   import { colors } from "../../utils/colors";
//   import PhotographyDealsScreen from "../../screens/PhototgraphyDealsScreen";
// import PhotoStudioScreen from "../../screens/PhotoStudioScreen";
// import StarStudioScreen from "../../screens/StarStudioScreen";

//   const Tab = createBottomTabNavigator();
//   const Stack = createNativeStackNavigator();
//   // ---------- Optimized Gradient Icon + Text ----------
//   const GradientTabIcon = ({ focused, source, label }) => {
//     const [maskReady, setMaskReady] = useState(false);

//     // icon area has fixed size so onLayout will fire immediately -> maskReady becomes true
//     return (
//       <View style={{ alignItems: "center", marginTop: 5 }}>
//         {/* Icon container (fixed size) */}
//         <View
//           style={{ width: 18, height: 18, justifyContent: "center", alignItems: "center" }}
//           onLayout={() => {
//             // layout known -> we can safely render MaskedView gradient overlay
//             if (!maskReady) setMaskReady(true);
//           }}
//         >
//           {/* Fallback/base icon so nothing is ever blank */}
//           <Image
//             source={source}
//             style={{
//               width: 20,
//               height: 20,
//               tintColor: focused ? "#1F1F1F" : "#1F1F1F", // base color (will be covered by gradient when available)
//             }}
//             resizeMode="contain"
//           />

//           {focused && maskReady && (
//             <MaskedView
//               style={{ position: "absolute", width: 20, height: 20 }}
//               maskElement={
//                 <View
//                   style={{
//                     width: 20,
//                     height: 20,
//                     justifyContent: "center",
//                     alignItems: "center",
//                     backgroundColor: "transparent",
//                   }}
//                 >
//                   {/* mask image must be single-color (we use tintColor:'black') */}
//                   <Image
//                     source={source}
//                     style={{ width: 20, height: 20, tintColor: "black" }}
//                     resizeMode="contain"
//                   />
//                 </View>
//               }
//             >
//               <LinearGradient
//                 colors={["#8225AF", "#0F52BA"]}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 style={{ flex: 1 }}
//               />
//             </MaskedView>
//           )}
//         </View>

//         {/* Label (text) */}
//         <View style={{ marginTop: 6, height: 12 }}>
//           {focused ? (
//             <MaskedView
//               style={{ minWidth: 50, height: 12 }}
//               maskElement={
//                 <View
//                   style={{
//                     flex: 1,
//                     justifyContent: "center",
//                     alignItems: "center",
//                     backgroundColor: "transparent",
//                   }}
//                 >
//                   <Text style={{ fontSize: 8, color: "black", textAlign: "center", fontWeight: "400" }}>
//                     {label}
//                   </Text>
//                 </View>
//               }
//             >
//               <LinearGradient
//                 colors={["#8225AF", "#0F52BA"]}
//                 start={{ x: 0, y: 0 }}
//                 end={{ x: 1, y: 1 }}
//                 style={{ flex: 1 }}
//               />
//             </MaskedView>
//           ) : (
//             <Text style={{ fontSize: 8, marginTop: 2, color: "#000", textAlign: "center" }}>
//               {label}
//             </Text>
//           )}
//         </View>
//       </View>
//     );
//   };

//   // -----------------------------------------------------

//   // -------------------------------------------------

//   // ---------- Home Stack ----------
//   const HomeStackScreen = () => (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       {/* Main Search tab Home */}
//       <Stack.Screen name="HomeMains" component={HomeScreen} />
//       <Stack.Screen name="PhotographyDeals" component={PhotographyDealsScreen} />
      


//     </Stack.Navigator>
//   );

// // ---------- Search Stack ----------
//   const SearchStackScreen = () => (
//     <Stack.Navigator screenOptions={{ headerShown: false }}>
//       {/* Main Search tab screen */}
//       <Stack.Screen name="SearchMain" component={SearchScreen} />
//       <Stack.Screen name="SearchScreen" component={SearchScreen} />
//       <Stack.Screen name="PhotoStudioScreen" component={PhotoStudioScreen} />
//       <Stack.Screen name="StarStudioScreen" component={StarStudioScreen} />
      
//     </Stack.Navigator>
//   );

//   const MainTabNavigator = () => {
//     // keep first-load flag if you still want home to show gradient on first app-open
//     const [isFirstLoad, setIsFirstLoad] = useState(true);

//     useEffect(() => {
//       const t = setTimeout(() => setIsFirstLoad(false), 100);
//       return () => clearTimeout(t);
//     }, []);

//     return (
//       <Tab.Navigator
//         initialRouteName="Home"
//         screenOptions={{
//           headerShown: false,
//           tabBarShowLabel: false,
//           tabBarStyle: {
//             height: 70,
//             backgroundColor:colors.white,
//             borderTopWidth: 0,
//             elevation: 5,
//             paddingTop:10,
//             paddingBottom: 10,
//           },
//         }}
//       >
//           {/* Home Tab */}
//         <Tab.Screen
//           name="Home"
//           component={HomeStackScreen}
//           options={({ route }) => {
//             const routeName = getFocusedRouteNameFromRoute(route) ?? "HomeMains";
//             const isHomeScreen = routeName === "HomeMains";

//             return {
//               tabBarIcon: ({ focused }) => (
//                 <GradientTabIcon
//                   focused={focused && isHomeScreen}
//                   source={Images.home_icon1}
//                   label="Home"
//                 />
//               ),
//             };
//           }}
//         />

//         {/* Search Tab */}
//             <Tab.Screen
//               name="Search"
//               component={SearchStackScreen}
//               options={({ route }) => {
//                 const routeName = getFocusedRouteNameFromRoute(route) ?? "SearchMain";
//                 const isSearchMain = routeName === "Search";

//                 return {
//                   tabBarIcon: ({ focused }) => (
//                     <GradientTabIcon
//                       focused={focused && isSearchMain}
//                       source={Images.search_image}
//                       label="Search"
//                     />
//                   ),
//                 };
//               }}
//               listeners={({ navigation }) => ({
//                 tabPress: e => {
//                   e.preventDefault(); 
//                   navigation.navigate("Search", { screen: "SearchMain" });
//                 },
//               })}
//             />
//         <Tab.Screen
//           name="Chats"
//           component={ChatScreen}
//           options={{
//             tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.chat_icon} label="Chats" />,
//           }}
//         />
//         <Tab.Screen
//           name="Alerts"
//           component={BookingScreen}
//           options={{
//             tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.booking_icon} label="Alerts" />,
//           }}
//         />
//         <Tab.Screen
//           name="Profile"
//           component={ProfileScreen}
//           options={{
//             tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.profile_icon} label="Profile" />,
//           }}
//         />

        
//       </Tab.Navigator>
//     );
//   };

//   export default MainTabNavigator;






import React, { useEffect, useState } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { View, Image, Text } from "react-native";
import MaskedView from "@react-native-masked-view/masked-view";
import LinearGradient from "react-native-linear-gradient";
import { getFocusedRouteNameFromRoute } from "@react-navigation/native";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";

import { Images } from "../../assets";
import HomeScreen from "../../screens/HomeScreen";
import SearchScreen from "../../screens/SearchScreen";
import ChatScreen from "../../screens/ChatScreen";
import BookingScreen from "../../screens/BookingScreen";
import ProfileScreen from "../../screens/ProfileScreen";
import { colors } from "../../utils/colors";
import PhotographyDealsScreen from "../../screens/PhototgraphyDealsScreen";
import PhotoStudioScreen from "../../screens/PhotoStudioScreen";
import StarStudioScreen from "../../screens/StarStudioScreen";
import { fontFamily, fontSize } from "../../utils/helpers";
import BusinessProfileScreen from "../../screens/BusinessProfileScreen";
import CustomerProfileScreen from "../../screens/CustomerProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// ---------- Optimized Gradient Icon + Text ----------
const GradientTabIcon = ({ focused, source, label }) => {
  const [maskReady, setMaskReady] = useState(false);

  return (
    <View style={{ alignItems: "center", marginTop: 5 }}>
      <View
        style={{ width: 18, height: 18, justifyContent: "center", alignItems: "center" }}
        onLayout={() => { if (!maskReady) setMaskReady(true); }}
      >
        <Image
          source={source}
          style={{ width: 20, height: 20, tintColor: "#1F1F1F" }}
          resizeMode="contain"
        />
        {focused && maskReady && (
          <MaskedView
            style={{ position: "absolute", width: 20, height: 20 }}
            maskElement={
              <View style={{ width: 20, height: 20, justifyContent: "center", alignItems: "center", backgroundColor: "transparent" }}>
                <Image source={source} style={{ width: 20, height: 20, tintColor: "black" }} resizeMode="contain" />
              </View>
            }
          >
            <LinearGradient
              colors={["#8225AF", "#0F52BA"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ flex: 1 }}
            />
          </MaskedView>
        )}
      </View>

      <View style={{ marginTop: 8, height: 12 ,
       minWidth: 50,
        // backgroundColor:"red"
        }}>
        {focused ? (
          <MaskedView
            style={{ minWidth: 50, height: 12, }}
            maskElement={
              <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "transparent" }}>
                <Text style={{ fontSize: fontSize(9), color: "black", textAlign: "center", fontFamily:fontFamily.poppins400 }}>
                  {label}
                </Text>
              </View>
            }
          >
            <LinearGradient
              colors={["#8225AF", "#0F52BA"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ flex: 1 }}
            />
          </MaskedView>
        ) : (
          <Text style={{ fontSize: fontSize(9), marginTop: 0, color: "#000", textAlign: "center", fontFamily:fontFamily.poppins400 }}>{label}</Text>
        )}
      </View>
    </View>
  );
};

// ---------- Home Stack ----------
const HomeStackScreen = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="HomeMains" component={HomeScreen} />
    <Stack.Screen name="PhotographyDeals" component={PhotographyDealsScreen} />
  </Stack.Navigator>
);

// ---------- Search Stack ----------
const SearchStackScreen = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="SearchMain" component={SearchScreen} />
    <Stack.Screen name="SearchScreen" component={SearchScreen} />
    <Stack.Screen name="PhotoStudioScreen" component={PhotoStudioScreen} />
    <Stack.Screen name="StarStudioScreen" component={StarStudioScreen} />
  </Stack.Navigator>
);

// ---------- Tab Navigator with SafeAreaInsets ----------
const TabNavigatorWrapper = ({role}) => {
  console.log("User role in MainTabNavigator:", role);
  const insets = useSafeAreaInsets();
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsFirstLoad(false), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          height: 70 + insets.bottom,
          paddingBottom: 10 + insets.bottom,
          paddingTop: 10,
          backgroundColor: colors.white,
          borderTopWidth: 0,
          elevation: 5,
          position: 'absolute', // prevent clipping
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "HomeMains";
          const isHomeScreen = routeName === "HomeMains";
          return {
            tabBarIcon: ({ focused }) => (
              <GradientTabIcon focused={focused && isHomeScreen} source={Images.home_icon1} label="Home" />
            ),
          };
        }}
      />

      <Tab.Screen
        name="Search"
        component={SearchStackScreen}
        options={({ route }) => {
          const routeName = getFocusedRouteNameFromRoute(route) ?? "SearchMain";
          const isSearchMain = routeName === "Search";
          return {
            tabBarIcon: ({ focused }) => (
              <GradientTabIcon focused={focused && isSearchMain} source={Images.search_image} label="Search" />
            ),
          };
        }}
        listeners={({ navigation }) => ({
          tabPress: e => {
            e.preventDefault();
            navigation.navigate("Search", { screen: "SearchMain" });
          },
        })}
      />

      <Tab.Screen
        name="Chats"
        component={ChatScreen}
        options={{
          tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.chat_icon} label="Chats" />,
        }}
      />

      <Tab.Screen
        name="Alerts"
        component={BookingScreen}
        options={{
          tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.booking_icon} label="Alerts" />,
        }}
      />

      {/* <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => <GradientTabIcon focused={focused} source={Images.profile_icon} label="Profile" />,
        }}
      /> */}

      
      {/* 👇 CONDITIONAL PROFILE TAB */}
      <Tab.Screen
        name="Profile"
        component={role === 'business' ? ProfileScreen : CustomerProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <GradientTabIcon focused={focused} source={Images.profile_icon} label="Profile" />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

// ---------- Main Tab Navigator ----------
// const MainTabNavigator = () => (
//   <SafeAreaProvider>
//     <TabNavigatorWrapper />
//   </SafeAreaProvider>
// );
const MainTabNavigator = ({ route }) => {
  const { role } = route.params || {}; // get role param
  return (
    <SafeAreaProvider>
      <TabNavigatorWrapper role={role} />
    </SafeAreaProvider>
  );
};

export default MainTabNavigator;



