import React from "react";
import { View, Text,ScrollView, Image, Alert } from "react-native";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import { AlertIcon, Images, MessageIcon } from "../../assets";
import GradientButton from "../../components/GradientButton";
import { colors } from "../../utils/colors";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
const BookingScreen = ()=>{
  const navigation = useNavigation();
  return(
  <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
    <View style={{
      alignItems:"center",
      justifyContent:"center",
      marginTop:hp(15),

    }}>
      <Text style={{
        color:"#000000",
        fontSize: fontSize(15),
        fontFamily:fontFamily.poppins400
      }}>Notifications</Text>

      <View style={{
        width:"100%",
        borderWidth:1,
        borderColor:"#F2F2F2",
        marginTop:hp(15)
      }}/>
  </View>

  <View style={{
    marginTop:hp(266),
    alignItems:"center",
    justifyContent:"center",
  }}>
      <AlertIcon/>
  </View>

  <View style={{
    alignItems:"center",
    marginTop:hp(13)
  }}>
    <Text style={{
      color:"#000000",
      fontSize:fontSize(16),
      fontFamily:fontFamily.poppins400,
    }}>No Alerts</Text>
  </View>
<View style={{
  marginTop:hp(47)
}}>  
  <GradientButton 
    type="filled"
    title={"Login Or Sign Up"}
    height={hp(44)} 
    onPress={() =>navigation.navigate("ChatsMessageScreen")}
      buttonStyle={{ width: wp(183)  }}
  /> 
</View>  

  </SafeAreaView>
  
  )

}
export default BookingScreen;
