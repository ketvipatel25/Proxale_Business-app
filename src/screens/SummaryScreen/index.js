import React from "react";
import { View, Text,Image ,TouchableOpacity, ScrollView} from "react-native";
import { CalendarIcon, CalenderIcon, EditIcon, Icon1, Images, SummaryStarImage, WatchIcon } from "../../assets";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import CheckBoxComponent from "../../components/CheckBoxComponent";
// import GraientButton from "../../components/GraientButton";
import GradientButton from "../../components/GradientButton";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";

const SummaryScreen = () => {
  const navigation = useNavigation();
  return (
  <SafeAreaView style={{flex:1, backgroundColor:"#fff"}}>
     <ScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}   // container style
      contentContainerStyle={{ paddingBottom: 50 }}        // inner content spacing
      showsVerticalScrollIndicator={false}           // vertical bar hide
    >
   <View style={{ 
      flexDirection: "row", 
      alignItems: "center", 
      justifyContent: "center" ,
      marginHorizontal:wp(17),
      marginTop:hp(14),
    }}>
      
    <TouchableOpacity onPress={()=>navigation.goBack()}
    style={{ position: "absolute", left: 0 }}>
      <Image 
        source={Images.back_icon} 
        style={{ width: 14, height: 14, resizeMode: "contain" }} 
      />
    </TouchableOpacity>

      {/* Center text */}
      <Text style={{
        fontSize: fontSize(16),
        fontFamily:fontFamily.poppins500,
        color: "#000000"
      }}>
        Summary
      </Text>
    </View>

    <View style={{
      width:"100%",
      borderWidth:1,
      borderColor:"#F2F2F2",
      marginTop:hp(16)
    }}/>

    <View style={{
      marginTop: hp(25),
      marginHorizontal: wp(19),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>
     
      <Text style={{
        color: "#000000",
        fontFamily:fontFamily.poppins600,
        fontSize:fontSize(14),
      }}>Selected Service</Text>
       <TouchableOpacity>
         <EditIcon/>
       </TouchableOpacity>
    </View>

    <View style={{
      marginHorizontal:wp(19),
      marginTop:hp(24),
      flexDirection:"row",
      alignItems:'center'
    }}>
      <Image source={Images.summary_image} style={{ width:wp(79), height:hp(76),   }}/>

      <Text style={{
        fontSize:fontSize(16),
        fontFamily:fontFamily.poppins600,
        color:"#000000",
        marginLeft:wp(23)      
      }}>Outdoor Photography{"\n"}Package</Text>
    </View>

    <View style={{
      marginHorizontal:wp(19),
      marginTop:hp(25),

    }}>
      <Text style={{
        color:"#000000",
        fontSize:fontSize(10),
        fontFamily:fontFamily.poppins400,
      }}>This Service Published By</Text>
    </View>
    
    <View style={{
      marginHorizontal:wp(19),
      marginTop:hp(9),
      alignItems:"center",
      flexDirection:"row",
      // backgroundColor:"red"
    }}>
      <SummaryStarImage/>

      <Text style={{
        color:"#000000",
        fontSize:fontSize(16),
        fontFamily:fontFamily.poppins600,
         marginLeft:wp(12),
         textAlignVertical:"center",
          includeFontPadding: false,
      }}>Star Studios</Text>

      <Image source={Images.blue_icon} style={{width:16.5, height:15.5, marginLeft:wp(13)}}/>
    </View>

    <View style={{
      marginHorizontal:wp(18),
      marginTop:hp(44),
    }}>
      <Text style={{
        fontSize:fontSize(16),
       fontFamily:fontFamily.poppins600,
        color:"#8225AF"
      }}>Price Details</Text>
    </View>

    <View style={{
      marginHorizontal:wp(17),
      marginTop:hp(25),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>
      <Text style={{
        fontSize:fontSize(14),
        color:"#000000",
       fontFamily:fontFamily.poppins400,
        lineHeight:22
      }}>Outdoor Photography{"\n"}Package</Text>

      <Text style={{
        fontSize:fontSize(14),
       fontFamily:fontFamily.poppins400,
        color:"#000000",  
      }}>Rs. 1200.00</Text>
    </View>

    <View style={{
      marginHorizontal:wp(18),
      marginTop:hp(11),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>
      <Text style={{
        color:"#8225AF",
        fontSize:fontSize(14),
        fontFamily:fontFamily.poppins400,
      }}>Discount (-10%)</Text>

      <Text style={{
        color:"#8225AF",
        fontSize:fontSize(14),
        fontFamily:fontFamily.poppins400,
      }}>- Rs. 120.00</Text>
    </View>

     <View style={{
      marginHorizontal:wp(17),
      marginTop:hp(5),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>
      <Text style={{
        color:"#000000",
        fontSize:fontSize(14),
        fontFamily:fontFamily.poppins400,
      }}>GST 7%</Text>

      <Text style={{
        color:"#000000",
        fontSize:fontSize(14),
        fontFamily:fontFamily.poppins400,
      }}>+ Rs. 75.60</Text>
    </View>

    <View style={{
      // width:"100%",
      marginHorizontal:17,
      borderWidth:1,
      borderColor:"#E4E4E4",
      marginTop:hp(15)
    }}/>

    <View style={{
      marginHorizontal:wp(18),
      marginTop:hp(16),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>
      <Text style={{
        color:"#000000",
        fontSize:fontSize(14),
         fontFamily:fontFamily.poppins700,
      }}>You’ll Pay</Text>

       <Text style={{
        color:"#8225AF",
         fontSize:fontSize(14),
        fontFamily:fontFamily.poppins700,
      }}>Rs. 1155.60</Text>
    </View>

  <View
  style={{
    width: "100%",              
    height: hp(66),            
    marginTop: hp(30),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FCF5FF",   
    paddingHorizontal: wp(21),  
  }}
>
  <Icon1 style={{ marginBottom: hp(12) }} />

  <Text
    style={{
      flex: 1,
      marginLeft: wp(19),
      fontSize: fontSize(12),
      color: "#000",
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false
    }}
  >
    Payment will not be transferred until{" "}
    <Text
      style={{
        fontFamily:fontFamily.poppins600,
      }}
    >
      Star Studio
    </Text>
    {" "}has completed your order.
  </Text>
 </View>

  <View style={{
    marginHorizontal:wp(19),
    marginTop:hp(44),
  }}>
    <Text style={{
      fontSize:fontSize(16),
      fontFamily:fontFamily.poppins700,
      color:"#8225AF"
    }}>Book Service Date & Time</Text>
  </View> 

  <View style={{
    // width:wp(340),
    height:hp(40),
    borderRadius:25,
    borderWidth:1,
    borderColor:"#E4E4E4",
    marginTop:hp(30),
    marginHorizontal:wp(19),
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    paddingHorizontal:wp(20)
   
    }}>
    <Text style={{
      color:"#000000",
      fontSize:fontSize(16),
      fontFamily:fontFamily.poppins400,
      
    }}>02 - 01 -2025</Text>
    <CalenderIcon/>
  </View>

  <View style={{
    // width:wp(340),
    height:hp(40),
    borderRadius:25,
    borderWidth:1,
    borderColor:"#E4E4E4",
    marginTop:hp(20),
    marginHorizontal:wp(19),
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between",
    paddingHorizontal:wp(20)
  }}>
     <Text style={{
      color:"#000000",
      fontSize:fontSize(16),
     fontFamily:fontFamily.poppins400,
      
    }}>10 : 00 to 11 : 00</Text>
    <WatchIcon/>
  </View>

  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), marginTop:hp(22) }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
      lineHeight:20,
      textAlignVertical:"center",
      includeFontPadding:false,
    }}
  >
    You can reschedule your service after order{"\n"}
    confirmation.
  </Text>
</View>

  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), marginTop:hp(10) }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
       textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  > 
  If the service provider is unavailable on your date, {"\n"}
  they will suggest a new date and time
  </Text>
</View>
 
 <View style={{
  width:"100%",
  borderWidth:4,
  borderColor:"#F6F6F6",
  marginTop:hp(26)
 }}/>

 <View style={{
  marginTop:hp(21),
  marginHorizontal:wp(19),
  alignItems:"center",
  flexDirection:"row",
  justifyContent:"space-between"
 }}>
  <Text style={{
    color:"#8225AF",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins700,
  }}>Your Location</Text>

  <EditIcon/>
  </View>

  <View style={{
    marginHorizontal:wp(19),
    marginTop:hp(21),
  }}>
    <Text style={{
      fontSize:fontSize(14),
      fontFamily:fontFamily.poppins500,
      color:"#000000",
    }}>Jit Shrimali</Text>

    <Text  style={{
      fontSize:fontSize(14),
       fontFamily:fontFamily.poppins400,
        color:"#000000",
      marginTop:hp(12),
      lineHeight:24
    }} >B01, Ganshyam Society, Sector 3A,{"\n"}
        Gandhinagar 302810, Gujarat</Text>

    <View style={{flexDirection:"row", alignItems:"center", marginTop:hp(14)}}>
    <Text style={{
      fontSize:fontSize(14),
      fontFamily:fontFamily.poppins500,
      color:"#000000",
    }}>Contact  :</Text>

    <Text style={{
      fontSize:fontSize(14),
      fontFamily:fontFamily.poppins400,
      color:"#000000",
    }}> +91 933392 928331</Text>
    </View>
  </View>

   <View style={{
    width:"100%",
    borderWidth:4,
    borderColor:"#F6F6F6",
    marginTop:hp(26)
   }}/>

   <View style={{
    marginHorizontal:wp(19),
    marginTop:hp(22),
   }}>
    <Text style={{
      fontSize:fontSize(14),
      fontFamily:fontFamily.poppins600,
      color:"#000000",
    }}>Cancellation Policy</Text>
   </View>
   
   
  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), marginTop:hp(17) }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
    Customers can cancel their service order before{"\n"} processing begins for a full refund
  </Text>
</View>

 
  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
    fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
    If the service is already in progress, a partial refund{"\n"} may be issued based on work completed.
  </Text>
</View>


  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
    fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
   No cancellations allowed for same-day or urgent{"\n"} services once booked. 
  </Text>
</View>


   <View style={{
    marginHorizontal:wp(19),
    marginTop:hp(25),
   }}>
    <Text style={{
      fontSize:fontSize(14),
      fontFamily:fontFamily.poppins600,
      color:"#000000",
    }}>Refund Policy</Text>
   </View>
   
   
  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), marginTop:hp(17) }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
   Full refunds are issued if the service is canceled{"\n"} before initiation.
  </Text>
</View>

 
  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
   Partial refunds are provided if the service is partially{"\n"} completed
  </Text>
</View>


  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
      lineHeight:20
    }}
  >
   No refunds for completed services or non-refundable{"\n"}services (e.g., consultation fees).
  </Text>
</View>

  <View style={{ flexDirection: "row", alignItems: "flex-start" , marginHorizontal:wp(19), }}>
  {/* Dot */}
  <Text style={{ fontSize: fontSize(15), marginRight: 6, color:'#000000' }}>•</Text>

  {/* Text */}
  <Text
    style={{
      flex: 1,
      color: "#000000",
      fontSize: fontSize(12),
      fontWeight: "400",
      fontFamily:fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false,
    }}
  >
  Refunds are processed within 5-7 business days to {"\n"}the original payment method.
  </Text>
</View>



<View style={{
  marginLeft:wp(19),
  marginTop:hp(21),
  flexDirection:"row",
  alignItems:"center"
}}>
   <CheckBoxComponent/>
<View
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginLeft:wp(21),
   
  }}
>
  <Text
    style={{
      color: "#000000",
      fontSize: fontSize(14),
      fontFamily: fontFamily.poppins400,
      textAlignVertical:"center",
      includeFontPadding:false
    }}
  >
    Yes, I accept to Proxale{" "}
  </Text>

  <Text
    style={{
      color: "#8225AF",
      fontSize: fontSize(14),
      fontFamily: fontFamily.poppins400,
       textAlignVertical:"center",
      includeFontPadding:false
      // textDecorationLine: "underline", // optional if you want link style
    }}
  >
    Terms & Policies
  </Text>

  <Text
    style={{
      color: "#FF0000",
      fontSize: fontSize(14),
      fontFamily: fontFamily.poppins400,
       textAlignVertical:"center",
      includeFontPadding:false
    }}
  >
    *
  </Text>
</View>
</View>
<View
  style={{
    marginLeft: wp(19),
    marginTop: hp(21),
    flexDirection: "row",
    alignItems: "flex-start", // 👈 key change
  }}
>
 <CheckBoxComponent/>

  <Text
    style={{
      marginLeft:wp(21),
      color: "#000000",
      fontSize: fontSize(14),
      fontFamily: fontFamily.poppins400,
      flexShrink: 1,
      flexWrap: "wrap",
      lineHeight: fontSize(18), // 👈 add lineHeight for proper spacing
    }}
  >
    Yes, I would like to receive emails about{"\n"}offers and discounts.
  </Text>
</View>



<View style={{
  marginTop:hp(26),
  marginHorizontal:wp(18)
}}>
 <GradientButton onPress={()=>console.log("press")}
 title="Continue Payment"
 height={50}
 buttonStyle={{}}
 />
 
</View>

  
  </ScrollView>
 </SafeAreaView>
  
  );
};

export default SummaryScreen;


