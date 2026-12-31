
import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './src/screens/LoginScreens/LoginScreen';
import BusinessOwnerScreen from './src/screens/LoginScreens/BusinessOwnerScreen';
import CustomerScreen from './src/screens/LoginScreens/CustomerScreen';
import SelectAccountScreen from './src/screens/LoginScreens/SelectAccountScreen';

import MainTabNavigator from './src/navigation/MainTabNavigator';
import SearchCityScreen from './src/screens/SearchCityScreen';
import PhotographyDealsScreen from './src/screens/PhototgraphyDealsScreen';
import PhotoStudioScreen from './src/screens/PhotoStudioScreen';
import SearchScreen from './src/screens/SearchScreen';
import StarStudioScreen from './src/screens/StarStudioScreen';
import OutdoorPhotographyScreen from './src/screens/OutdoorPhototgraphyScreen';
import SummaryScreen from './src/screens/SummaryScreen';
import OrderConfirmationScreen from './src/screens/OrderConfirmationScreen';
import ChatsMessageScreen from './src/screens/ChatsMessageScreen';
import ChatDetailsScreen from './src/screens/ChatDetailsScreen';
import OverviewScreen from './src/screens/OverviewScreen';
import EditProfileScreen from './src/screens/EditProfileScreen';
import OrdersScreen from './src/screens/OrdersScreen';
import OrderDetailsScreen from './src/screens/OrderDetailsScreen';
import PaymentScreen from './src/screens/PaymentScreen';
import ProfileDetailsScreen from './src/screens/ProfileDetailsScreen';
import ContactDetailsScreen from './src/screens/ContactDetailsScreen';
import LoginDetailsScreen from './src/screens/LoginDetailsScreen';
import PrivacySettingsScreen from './src/screens/PrivacySettingsScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import { StatusBar } from "react-native";
import BusinessProfileScreen from './src/screens/BusinessProfileScreen';
import CustomerProfileScreen from './src/screens/CustomerProfileScreen';
import CustomerSettingScreen from './src/screens/CustomerSettingScreen';
import CustomerModifyProfileScreen from './src/screens/CustomerMofiyProfileScreen';
import CustomerLoginDetailsScreen from './src/screens/CustomerLoginDetailsScreen';
import CustomerPrivacySetting from './src/screens/CustomerPrivacySetting';
import CustomerEmailAlertScreen from './src/screens/CustomerEmailAlertScreen';
import CustomerReviewScreen from './src/screens/CustomerReviewScreen';
import CustomerSavedScreen from './src/screens/CustomerSavedScreen';
import CustomerAddress from './src/screens/CustomerAddressScreen';
import BusinessReviewScreen from './src/screens/BusinessReviewScreen';
import BusinessSavedScreen from './src/screens/BusinessSavedScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    
  <NavigationContainer>
      <StatusBar
        translucent
        backgroundColor="transparent"
        barStyle="dark-content"
      />
<Stack.Navigator initialRouteName='Login'>
  <Stack.Screen 
    name="Login" 
    component={LoginScreen} 
    options={{ headerShown: false,}} 
  />
  <Stack.Screen 
    name="Business" 
    component={BusinessOwnerScreen} 
    options={{ headerShown: false,  }} 
  />
  <Stack.Screen 
    name="CustomerScreen" 
    component={CustomerScreen} 
    options={{ headerShown: false }} 
  />
  <Stack.Screen 
    name="selectAccount" 
    component={SelectAccountScreen} 
    options={{ headerShown: false }} 
  />
  <Stack.Screen 
    name="MainTabs" 
    component={MainTabNavigator} 
    options={{ headerShown: false }} 
  />
    <Stack.Screen 
    name="SearchCityScreen" 
    component={SearchCityScreen} 
    options={{ headerShown: false }} 
  />
   <Stack.Screen 
    name="PhotographyDeals" 
    component={PhotographyDealsScreen} 
    options={{ headerShown: false }} 
  />
   <Stack.Screen 
    name="PhotoStudioScreen" 
    component={PhotoStudioScreen} 
    options={{ headerShown: false }} 
  />
   <Stack.Screen 
    name="StarStudioScreen" 
    component={StarStudioScreen} 
    options={{ headerShown: false }} 
  />
  <Stack.Screen 
  name="Search" 
  component={SearchScreen} 
  options={{ headerShown: false }} 
/>
    <Stack.Screen 
  name="OutdoorPhotographyScreen" 
  component={OutdoorPhotographyScreen} 
  options={{ headerShown: false }} 
/>
  <Stack.Screen 
  name="SummaryScreen" 
  component={SummaryScreen} 
  options={{ headerShown: false }} 
/>
 <Stack.Screen 
  name="OrderConfirmationScreen" 
  component={OrderConfirmationScreen} 
  options={{ headerShown: false }} 
/>
{/* <Stack.Screen 
  name="ChatsMessageScreen" 
  component={ChatsMessageScreen} 
  options={{ headerShown: false }} 
/> */}
<Stack.Screen 
  name="ChatDetailsScreen" 
  component={ChatDetailsScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="OverviewScreen" 
  component={OverviewScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="EditProfileScreen" 
  component={EditProfileScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="OrdersScreen" 
  component={OrdersScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="OrderDetailsScreen" 
  component={OrderDetailsScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="PaymentScreen" 
  component={PaymentScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="ProfileDetails" 
  component={ProfileDetailsScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="ContactDetails" 
  component={ContactDetailsScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="LoginDetails" 
  component={LoginDetailsScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="PrivacySettings" 
  component={PrivacySettingsScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="Notification" 
  component={NotificationScreen} 
  options={{ headerShown: false }} 
/>

<Stack.Screen 
  name="BusinessProfileScreen" 
  component={BusinessProfileScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="CustomerProfileScreen" 
  component={CustomerProfileScreen} 
  options={{ headerShown: false }} 
/>
<Stack.Screen 
  name="CustomerSettingScreen" 
  component={CustomerSettingScreen} 
  options={{ headerShown: false }} 
/>
{/* <Stack.Screen 
  name="CustomerOrderScreem" 
  component={CustomerOrderScreem} 
  options={{ headerShown: false }} 
/> */}
<Stack.Screen  name="CustomerModifyProfileScreen" 
component={CustomerModifyProfileScreen} options={{ headerShown: false }} />

<Stack.Screen name="CustomerLoginDetailsScreen"component={CustomerLoginDetailsScreen}options={{headerShown:false }}/>
<Stack.Screen name="CustomerPrivacySetting" component={CustomerPrivacySetting} options={{ headerShown: false }} />
<Stack.Screen name="CustomerEmailAlertScreen" component={CustomerEmailAlertScreen}  options={{ headerShown:false }}/>
<Stack.Screen name="CustomerReviewScreen"  component={CustomerReviewScreen}  options={{ headerShown: false }}/>
<Stack.Screen name="CustomerSavedScreen"  component={CustomerSavedScreen}  options={{ headerShown: false }} />
<Stack.Screen name="CustomerAddress"  component={CustomerAddress}  options={{ headerShown: false }} />
<Stack.Screen name="BusinessReviewScreen"  component={BusinessReviewScreen}  options={{ headerShown: false }} />
<Stack.Screen name="BusinessSavedScreen"  component={BusinessSavedScreen}  options={{ headerShown: false }} />
</Stack.Navigator>
</NavigationContainer>
  );
}
