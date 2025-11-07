import React from "react";
import { View ,Text, Image, TouchableOpacity} from "react-native";
import { Images } from "../../assets";
import { hp, wp, fontSize, fontFamily } from "../../utils/helpers";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
const OverviewScreen = ()=>{
  const navigation = useNavigation();
  return(
    <SafeAreaView style={{flex:1,backgroundColor:"#fff"}}>
     <View
  style={{
    marginTop: hp(15),
    marginHorizontal: wp(17),
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <TouchableOpacity onPress={()=>navigation.goBack()}>
    <Image
      source={Images.back_icon}
      style={{
        width: 14,
        height: 14,
        resizeMode: "contain",
      }}
    />
  </TouchableOpacity>

  <View style={{ flex:1, alignItems: "center" }}>
    <Text
      style={{
        fontSize: fontSize(14),
        color: "#000",
       fontFamily:fontFamily.poppins400
      }}
    >
     Overview
    </Text>
  </View>
</View>

<View style={{
  width:'100%',
  borderWidth:1,
  borderColor:"#F2F2F2",
  marginTop:hp(20)
}}/>

<View style={{
  marginHorizontal:wp(22),
  marginTop:hp(31),
  
}}>  
  <Text style={{
    fontSize:fontSize(16),
     fontFamily:fontFamily.poppins400,
    color:"#000000"
  }}>Total Revenue</Text>


  <Text style={{
    fontSize:fontSize(23),
     fontFamily:fontFamily.poppins700,
    color:"#000000",
    marginTop:hp(7)
  }}>90.40K</Text>

  <View style={{
     width:'100%',
  borderWidth:1,
  borderColor:"#D4D4D4",
  marginTop:hp(18)
  }}/>
</View>

<View style={{
  marginHorizontal:wp(22),
  marginTop:hp(26),
  
}}>  
  <Text style={{
    fontSize:fontSize(16),
     fontFamily:fontFamily.poppins400,
    color:"#000000"
  }}>Total Orders</Text>


  <Text style={{
    fontSize:fontSize(23),
     fontFamily:fontFamily.poppins700,
    color:"#000000",
    marginTop:hp(7)
  }}>100</Text>

  <View style={{
     width:'100%',
  borderWidth:1,
  borderColor:"#D4D4D4",
  marginTop:hp(26)}}/>
</View>

<View style={{
  marginHorizontal:wp(22),
  marginTop:hp(26),
  
}}>  
  <Text style={{
    fontSize:fontSize(16),
     fontFamily:fontFamily.poppins400,
    color:"#000000"
  }}>Completed Order</Text>


  <Text style={{
    fontSize:fontSize(23),
     fontFamily:fontFamily.poppins700,
    color:"#000000",
    marginTop:hp(7)
  }}>90</Text>

   <View style={{
     width:'100%',
  borderWidth:1,
  borderColor:"#D4D4D4",
  marginTop:hp(26)}}/>
</View>



<View style={{
  marginHorizontal:wp(22),
  marginTop:hp(26),
  
}}>  
  <Text style={{
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400,
    color:"#000000"
  }}>Not Started Order</Text>


  <Text style={{
    fontSize:fontSize(23),
     fontFamily:fontFamily.poppins700,
    color:"#000000",
    marginTop:hp(7)
  }}>10</Text>

   <View style={{
     width:'100%',
  borderWidth:1,
  borderColor:"#D4D4D4",
  marginTop:hp(26)}}/>
</View>





       
    </SafeAreaView>
  )
}
export default OverviewScreen;