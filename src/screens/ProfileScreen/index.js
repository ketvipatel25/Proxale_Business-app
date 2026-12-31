import React from "react";
import { View, Text,ScrollView, Image, TouchableOpacity,StatusBar, Platform  } from "react-native";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import LinearGradient from 'react-native-linear-gradient';
import { AdsIcon, ArrowIcon, Images, Kycicon, Listing, LoginDetails, ModifyProfile, NotificationIcon, OrderIcon, OverviewIcon, PaymentIcon, PrivacySettings, ReviewsIcon, SavedIcon, SaveIcon } from "../../assets";
import { useNavigation } from "@react-navigation/native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../utils/colors";
const ProfileScreen = ()=>{
  const navigation = useNavigation();
    return(
  
  <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
      <ScrollView 
       showsVerticalScrollIndicator={false} 
       contentContainerStyle={{paddingBottom:hp(110) }}
      >
      
  <LinearGradient
  colors={["#0F52BA", "#8225AF"]}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 0 }}
  style={{
    width: "100%",
    height: hp(78), 
  }}
>
  <TouchableOpacity onPress={()=>navigation.goBack()}>
  <View style={{
    position: "absolute",
    top: hp(12),
    left: wp(10),
    // backgroundColor:"red"
    // width: wp(16.41),.
    // height: hp(16.41),
  }}>
    <ArrowIcon />
  </View>
  </TouchableOpacity>

  <View style={{
    marginTop: hp(28),
    alignSelf: "center",
  }}>
    <Image
      source={Images.star_studio_circle_image}
      style={{ width: 100, height: 100, resizeMode: "contain" }}
    />
  </View>
</LinearGradient>

 <View style={{ marginTop: hp(60), alignItems: "center", flexDirection:"row",justifyContent:'center' }}>
    <Text style={{
        color: "#000000",
        fontSize: fontSize(20),
       fontFamily:fontFamily.poppins600,
       textAlignVertical:"center",
       includeFontPadding:false
      }}>
        Star Studio
    </Text>

    <Image source={Images.blue_icon} style={{ marginLeft:8, width:wp(11.75), height:hp(12)}} />
  </View>

  {/* ---- Row 1 ---- */}
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: wp(23),
    marginTop: hp(24),
  }}
>
  {/* 1️⃣ Overview */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("OverviewScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <OverviewIcon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
        color: "#000",
        fontFamily:fontFamily.poppins400
      }}
    >
      Overview
    </Text>
  </TouchableOpacity>
  <TouchableOpacity
  activeOpacity={0.7}
  onPress={() => navigation.navigate("OrdersScreen")}
  style={{ alignItems: "center" }}
  >
  <View
    style={{
      width: wp(60),
      height: wp(60),
      borderRadius: wp(30),
      backgroundColor: "#FAF1FF",
      alignItems: "center",
      justifyContent: "center",
      position: "relative", // for absolute badge
    }}
  >
    <OrderIcon />

    <View
      style={{
        backgroundColor: "#000000",
        width: 23,
        height: 23,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        position: "absolute",
        top: wp(40),    
        right: -wp(1),  
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: fontSize(10),
           fontFamily:fontFamily.poppins600,
           includeFontPadding:false,
           textAlignVertical:"center"
        }}
      >
        03
      </Text>
    </View>
  </View>

  <Text
    style={{
      marginTop: hp(9),
      fontSize: fontSize(12),
      color: "#000",
       fontFamily:fontFamily.poppins400
    }}
  >
    Orders
  </Text>
</TouchableOpacity>


  {/* 3️⃣ Listing */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("StarStudioScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Listing />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
         fontFamily:fontFamily.poppins400,
        color: "#000",
      }}
    >
      Listing
    </Text>
  </TouchableOpacity>

  {/* 4️⃣ Payment */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("PaymentScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <PaymentIcon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
         fontFamily:fontFamily.poppins400,
        color: "#000",
      }}
    >
      Payment
    </Text>
  </TouchableOpacity>
</View>

{/* ---- Row 2 ---- */}
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: wp(23),
    marginTop: hp(22),
  }}
>
  {/* 5️⃣ Ads */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("AdsScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <AdsIcon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
        color: "#000",
         fontFamily:fontFamily.poppins400
      }}
    >
      Ads
    </Text>
  </TouchableOpacity>

  {/* 6️⃣ Reviews */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("BusinessReviewScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ReviewsIcon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
        color: "#000",
         fontFamily:fontFamily.poppins400
      }}
    >
      Reviews
    </Text>
  </TouchableOpacity>

  {/* 7️⃣ Saved */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("BusinessSavedScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <SavedIcon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
        color: "#000",
         fontFamily:fontFamily.poppins400
      }}
    >
      Saved
    </Text>
  </TouchableOpacity>

  {/* 8️⃣ KYC */}
  <TouchableOpacity
    activeOpacity={0.7}
    onPress={() => navigation.navigate("KycScreen")}
    style={{ alignItems: "center" }}
  >
    <View
      style={{
        width: wp(60),
        height: wp(60),
        borderRadius: wp(30),
        backgroundColor: "#FAF1FF",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Kycicon />
    </View>
    <Text
      style={{
        marginTop: hp(9),
        fontSize: fontSize(12),
        color: "#000",
         fontFamily:fontFamily.poppins400
      }}
    >
      KYC
    </Text>
  </TouchableOpacity>
</View>

<View style={{
  width:"100%",
  borderWidth:1,
  borderColor:"#E4E4E4",
  marginTop:hp(30)
}}/>


<View style={{
  marginHorizontal:wp(20),
  marginTop:hp(26)
}}>
  <Text style={{
    color:"#000000",
    fontSize:fontSize(16),
     fontFamily:fontFamily.poppins500
  }}>Account Settings</Text>
</View>
<View style={{
  marginHorizontal:wp(23),
  marginTop:hp(28)
  
}}>


<TouchableOpacity onPress={()=>navigation.navigate("EditProfileScreen")}>
<View style={{
  flexDirection:"row",
  alignItems:"center",
}}>
  
  <View style={{
    width:22,
      alignItems:'center',
      

  }}>
  <ModifyProfile height={18} width={18}/>
  </View>
  
  
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Modify Profile</Text>
</View>
</TouchableOpacity>


<TouchableOpacity onPress={()=>navigation.navigate("LoginDetails")}>
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
   <View style={{
    width:22,
    alignSelf:'center',
    alignItems:'center'
  }}>
  <LoginDetails height={18} width={13.98}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
     fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Login Details</Text>
</View>
</TouchableOpacity>

<TouchableOpacity onPress={()=>navigation.navigate("PrivacySettings")}>
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
   <View style={{
    width:22,
    alignItems:'center'
  }}>
  <PrivacySettings height={18} width={14.11}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
     fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Privacy Setting</Text>
</View>
</TouchableOpacity>

<TouchableOpacity onPress={()=>navigation.navigate("Notification")}>
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
  <View style={{
    width:22,
     alignItems:'center'
  }}>
  <NotificationIcon height={18} width={18}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
   fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Notifications</Text>
</View>
</TouchableOpacity>
</View>




<View style={{
  width:"100%",
  borderWidth:1,
  borderColor:"#E4E4E4",
  marginTop:hp(31)
}}/>


<View style={{
  marginHorizontal:wp(20),
  marginTop:hp(24)
}}>
  <Text style={{
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins500
  }}>More Links</Text>
</View>

<View style={{
  marginHorizontal:wp(23),
  marginTop:hp(28)
  
}}>


{/* <TouchableOpacity onPress={()=>navigation.navigate("EditProfileScreen")}> */}
<View style={{
  flexDirection:"row",
  alignItems:"center",
}}>
  
  <View style={{
    width:22,
    alignItems:'center',
      

  }}>
  <ModifyProfile height={18} width={18}/>
  </View>
  
  
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
     fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Help Center</Text>
</View>
{/* </TouchableOpacity> */}


{/* <TouchableOpacity onPress={()=>navigation.navigate("LoginDetails")}> */}
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
   <View style={{
    width:22,
    alignSelf:'center',
    alignItems:'center'
  }}>
  <LoginDetails height={18} width={13.98}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>What’s New</Text>
</View>
{/* </TouchableOpacity> */}

{/* <TouchableOpacity onPress={()=>navigation.navigate("PrivacySettings")}> */}
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
   <View style={{
    width:22,
    alignItems:'center'
  }}>
  <PrivacySettings height={18} width={14.11}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
     fontSize:fontSize(15),
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Privacy Setting</Text>
</View>
{/* </TouchableOpacity> */}

{/* <TouchableOpacity onPress={()=>navigation.navigate("Notification")}> */}
<View style={{
  flexDirection:"row",
  alignItems:"center",
    marginTop:hp(24)
}}>
  <View style={{
    width:22,
     alignItems:'center'
  }}>
  <NotificationIcon height={18} width={18}/>
</View>
  <Text style={{
    marginLeft:wp(25),
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins400
  }}>Terms of Use</Text>
</View>
{/* </TouchableOpacity> */}
</View>
    </ScrollView>
    </SafeAreaView>
  
  )

}
export default ProfileScreen;
