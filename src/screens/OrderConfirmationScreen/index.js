import React from "react";
import { colors } from "../../utils/colors";
import { SafeAreaView, Text, Vibration, View } from "react-native";
import { fontFamily, hp, wp } from "../../utils/helpers";
import LinearGradient from "react-native-linear-gradient";
const OrderConfirmationScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.white }}>
      <View style={{
        marginTop:hp(15),
        marginHorizontal:wp(25),
        alignItems:"center",
        justifyContent:"center",

      }}>
        <Text style={{
          color:"#000000",
          fontFamily:fontFamily.regular,
          fontSize:14,
          fontWeight:"400"
        }}>Order Confirmation</Text>
      </View>


<View
  style={{
    width: "100%",
    height: hp(142),
    marginTop: hp(20),
    alignItems: "center",
    justifyContent: "center",}}
>
  <LinearGradient
    colors={["#0F52BA", "#8225AF"]} // start & end color
    start={{ x: 0, y: 0 }} // gradient top-left થી
    end={{ x: 1, y: 1 }}   // bottom-right સુધી
    style={{
      width: "100%",
      height: "100%",
      alignItems: "center",
      // justifyContent: "center",
    }}
  >
    <Text
      style={{
        color: "#FFFFFF",
        fontFamily: fontFamily.semiBold,
        fontSize: 18,
        fontWeight: "700",
        marginTop:hp(30)
      }}
    >
      Order Placed Successfully
    </Text>

    <Text
      style={{
        color: "#FFFFFF",
        fontFamily: fontFamily.semiBold,
        fontSize: 12,
        fontWeight: "500",
         marginTop:hp(20)
      }}
    >
      Order ID : 242524333
    </Text>

    <Text
      style={{
        color: "#FFFFFF",
        fontFamily: fontFamily.semiBold,
        fontSize: 12,
        fontWeight: "500",
      }}
    >
      Order Date : 29th March 2025  10 : 33 AM 
    </Text>
  </LinearGradient>
</View>

<View
  style={{
    marginHorizontal: wp(25),
    marginTop: hp(30),
  }}
>
  {/* Service Details */}
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    }}
  >
    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}
    >
      Service Details
    </Text>

    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}
    >
      Outdoor Photography Package
    </Text>
  </View>

  {/* Scheduled Date & Time */}
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: hp(18),
    }}
  >
    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}
    >
      Scheduled Date & Time
    </Text>

    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}
    >
      1st April, 2025 10:30 AM
    </Text>
  </View>

  {/* Service Provider Details */}
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: hp(18),
    }}
  >
    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}
    >
      Service Provider Details
    </Text>

    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}
    >
      Star Studios
    </Text>
  </View>

  {/* Order Total & Payment Status */}
  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginTop: hp(18),
    }}
  >
    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}
    >
      Order Total & Payment Status
    </Text>

    <Text
      style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}
    >
      Rs. 1100.00
    </Text>
  </View>

  {/* Divider */}
  <View
    style={{
      width: "100%",
      borderColor: "#D9D9D9",
      marginTop: hp(30),
      borderWidth:1
    }}
  />

  <View style={{
    marginTop:hp(25),
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
  }}>
    <Text  style={{
        fontSize: 12,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}>Payment Method Used</Text>

        <Text  style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}>Payment Method Used</Text>
  </View>

  <View style={{
    marginTop:hp(20),
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center"
  }}>
    <Text  style={{
        fontSize: 12,
        fontFamily: fontFamily.regular,
        fontWeight: "400",
        color: "#000000",
      }}>Transaction ID</Text>

        <Text  style={{
        fontSize: 10,
        fontFamily: fontFamily.semiBold,
        fontWeight: "800",
        color: "#000000",
      }}>7887 ER999375900028</Text>
  </View>

  <View
    style={{
      width: "100%",
      borderColor: "#D9D9D9",
      marginTop: hp(30),
      borderWidth:1
    }}
  />

  <View style={{
    marginTop:hp(25),
    alignItems:"center",
    justifyContent:"center"
  }}>
    <Text style={{
      color:"#8225AF",
      fontFamily:fontFamily.semiBold,
      fontSize:20,
      fontWeight:"800",
    }}>What Next?</Text>

    <Text style={{
      color:"#000000",
      fontFamily:fontFamily.regular,
      fontSize:14,
      fontWeight:"400",
      marginTop:hp(8)
    }}>Your service provider will contact you soon.</Text>
  </View>

   <View
    style={{
      width: "100%",
      borderColor: "#D9D9D9",
      marginTop: hp(20),
      borderWidth:1
    }}
  />
</View>

    </SafeAreaView>
  );
}

export default OrderConfirmationScreen;