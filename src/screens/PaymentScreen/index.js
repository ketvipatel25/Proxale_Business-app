import React from "react";
import { Image, Text, View,TouchableOpacity } from "react-native";
import { Images } from "../../assets";
import { fontFamily, hp, wp } from "../../utils/helpers";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fontSize } from "../../utils/helpers";
const PaymentScreen=()=>{
  const navigation = useNavigation();
  return(
   <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
    <View style={{
       marginTop:hp(15),
       marginHorizontal:wp(17),
       flexDirection:"row",
       alignItems:'center',
    }}>
      <TouchableOpacity onPress={()=>navigation.goBack()}>
      
      <Image source={Images.back_icon} style={{width:14, height:14, resizeMode:'contain'}}/>
      </TouchableOpacity>
      <View style={{flex:1,alignItems:"center"}}>
      <Text style={{
        color:'#000000',
        fontSize:fontSize(14),
       fontFamily:fontFamily.poppins400
      }}>Payments</Text>
      </View>
    </View>

    <View style={{
      width:"100%",
      borderWidth:1,
      borderColor:"#F2F2F2",
      marginTop:hp(15)
    }}/>

    <View style={{
      marginTop:hp(31),
      marginHorizontal:wp(22)
    }}>
      <Text style={{
          fontSize:fontSize(16),
           fontFamily:fontFamily.poppins400,
          color:"#000000"
        }}>Total Ordered Value</Text>
      
      <Text style={{
          fontSize:fontSize(23),
           fontFamily:fontFamily.poppins700,
          color:"#000000",
          marginTop:hp(7)
        }}>90</Text>


      <View style={{
        marginTop:hp(25),
        width:"100%",
        borderWidth:1,
        borderColor:"#D4D4D4"
      }}/>
    </View>

    <View style={{
      marginTop:hp(25),
      marginHorizontal:wp(22)
    }}>
      <Text style={{
          fontSize:fontSize(16),
          fontFamily:fontFamily.poppins400,
          color:"#000000"
        }}>Total Earned</Text>
      
      <Text style={{
          fontSize:fontSize(23),
           fontFamily:fontFamily.poppins700,
          color:"#000000",
          marginTop:hp(7)
        }}>85K</Text>

      <View style={{
        marginTop:hp(25),
        width:"100%",
        borderWidth:1,
        borderColor:"#D4D4D4"
      }}/>
    </View>

     <View style={{
      marginTop:hp(25),
      marginHorizontal:wp(22)
    }}>
      <Text style={{
        
          fontSize:fontSize(16),
           fontFamily:fontFamily.poppins400,
          color:"#000000"
        }}>Total Commission Paid</Text>
      
      <Text style={{
          fontSize:fontSize(23),
           fontFamily:fontFamily.poppins700,
          color:"#000000",
          marginTop:hp(7)
        }}>5K</Text>

      <View style={{
        marginTop:hp(25),
        width:"100%",
        borderWidth:1,
        borderColor:"#D4D4D4"
      }}/>
    </View>

    
     <View style={{
      marginTop:hp(25),
      marginHorizontal:wp(22)
    }}>
      <Text style={{
          fontSize:fontSize(16),
          fontFamily:fontFamily.poppins400,
          color:"#000000"
        }}>Approved Payment</Text>
      
      <Text style={{
          fontSize:fontSize(23),
           fontFamily:fontFamily.poppins700,
          color:"#000000",
          marginTop:hp(7)
        }}>70K</Text>

      <View style={{
        marginTop:hp(25),
        width:"100%",
        borderWidth:1,
        borderColor:"#D4D4D4"
      }}/>
    </View>

      <View style={{
      marginTop:hp(25),
      marginHorizontal:wp(22)
    }}>
      <Text style={{
          fontSize:fontSize(16),
          fontFamily:fontFamily.poppins400,
          color:"#000000"
        }}>Awaiting Payment</Text>
      
      <Text style={{
          fontSize:fontSize(23),
           fontFamily:fontFamily.poppins700,
          color:"#000000",
          marginTop:hp(7)
        }}>15K</Text>

      <View style={{
        marginTop:hp(25),
        width:"100%",
        borderWidth:1,
        borderColor:"#D4D4D4"
      }}/>
    </View>
   </SafeAreaView>
  )
}
export default PaymentScreen;