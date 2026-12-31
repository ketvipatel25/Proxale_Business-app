import React from "react";
import { Image, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Text } from "react-native";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import { Images } from "../../assets";
const CustomerAddress=()=>{
  return(
    <SafeAreaView>
      <View style={{
        marginTop:hp(14),
        marginHorizontal:wp(17),
        flexDirection:"row",
        alignItems:'center'
      }}>
        <Image source={Images.back_icon} style={{width:14, height:14, resizeMode:"contain"}}/>
        <View style={{flex:1,alignItems:'center'}}>
        <Text style={{
          color:"#000000",
          fontSize:fontSize(14),
          fontFamily:fontFamily.poppins400
        }}>Address</Text>
        </View>
      </View>
         <View
                    style={{
                      width: "100%",
                      borderColor: "#EEEEEE",
                      borderWidth: 1,
                      marginTop: hp(15),
                    }}
                  />
    </SafeAreaView>
  )
}
export default CustomerAddress;