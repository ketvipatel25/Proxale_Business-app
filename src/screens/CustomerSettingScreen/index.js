import { Text, ScrollView, TouchableOpacity, View, Image } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "../../utils/colors";
import { fontFamily, fontSize, hp,wp } from "../../utils/helpers";
import LinearGradient from 'react-native-linear-gradient';
import { AddressIcon, Images, LoginDetails, ModifyProfile, NotificationIcon, OrderIcon, PaymentIcon, PrivacySettings, ReviewsIcon, SavedIcon, ThreeDotIcon } from "../../assets";
import { useNavigation } from "@react-navigation/native";

const CustomerSettingScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
        <ScrollView 
             showsVerticalScrollIndicator={false} 
             contentContainerStyle={{paddingBottom:hp(27) }}
            >
               <View>
                <LinearGradient
                  colors={['#0F52BA', '#8225AF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={{
                    width: '100%',
                    height: hp(78),
                    alignItems: 'flex-end',
                    paddingRight: wp(15),
                    paddingTop: hp(14),
                  }}
                >
                {/* <TouchableOpacity onPress={()=>navigation.navigate("CustomerSettingScreen")}>
                  <ThreeDotIcon />
                </TouchableOpacity> */}
                </LinearGradient>
              
                <Image
                  source={Images.star_studio_circle_image}
                  style={{
                    width: hp(100),
                    height: hp(100),
                    resizeMode: 'cover',
                    borderRadius: hp(50),
                    position: 'absolute',
                    alignSelf: 'center',
                    marginTop:hp(28)
                  }}
                />
              </View>
              
              <View style={{
                marginTop:hp(60),
                alignItems:"center"
              }}>
                 <Text style={{
                  fontFamily:fontFamily.poppins600,
                  color:"#000000",
                  fontSize:fontSize(20)
                }}>Jit Shrimali</Text>
              </View>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginHorizontal: wp(23),
                marginTop: hp(24),
              }}
            >
              {/* 1️⃣ OrderIcon */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate("OrdersScreen")}
                style={{ alignItems: "center" }}
              >
                <View
                  style={{
                    width: wp(60.87),
                    height: wp(60),
                    borderRadius: wp(30),
                    backgroundColor: "#FAF1FF",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <OrderIcon />
                </View>
                <Text
                  style={{
                    marginTop: hp(9),
                    fontSize: fontSize(12),
                    color: "#000",
                    fontFamily:fontFamily.poppins400,
                  }}
                >
                  My Orders
                </Text>
              </TouchableOpacity>
              {/* 2️⃣ Reviews */}
              <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => navigation.navigate("CustomerReviewScreen")}
              style={{ alignItems: "center" }}
              >
              <View
                style={{
                  width: wp(60.87),
                  height: wp(60),
                  borderRadius: wp(30),
                  backgroundColor: "#FAF1FF",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative", // for absolute badge
                }}
              >
                <ReviewsIcon />
            
              </View>
            
              <Text
                style={{
                  marginTop: hp(9),
                  fontSize: fontSize(12),
                  color: "#000",
                  fontFamily:fontFamily.poppins400,
                }}
              >
                Reviews
              </Text>
            </TouchableOpacity>
            
            
              {/* 3️⃣ Saved */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate("CustomerSavedScreen")}
                style={{ alignItems: "center" }}
              >
                <View
                  style={{
                    width: wp(60.87),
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
                    fontFamily:fontFamily.poppins400,
                    color: "#000",
                  }}
                >
                  Saved
                </Text>
              </TouchableOpacity>
            
              {/* 4️⃣ Address */}
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigation.navigate("CustomerAddress")}
                style={{ alignItems: "center" }}
              >
                <View
                  style={{
                    width: wp(60.87),
                    height: wp(60),
                    borderRadius: wp(30),
                    backgroundColor: "#FAF1FF",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AddressIcon />
                </View>
                <Text
                  style={{
                    marginTop: hp(9),
                    fontSize: fontSize(12),
                    fontFamily:fontFamily.poppins400,
                    color: "#000",
                  }}
                >
                  Address
                </Text>
              </TouchableOpacity>
            </View>

            <View style={{
              width:"100%",
              borderWidth:1,
              borderColor:"#E4E4E4",
              marginTop:hp(33)
            }}/>

            
            <View style={{
              marginHorizontal:wp(20),
              marginTop:hp(26)
            }}>
              <Text style={{
                color:"#000000",
                fontFamily:fontFamily.poppins500,
                fontSize:fontSize(14),
              }}>Account Settings</Text>
            </View>
            <View style={{
              marginHorizontal:wp(23),
              marginTop:hp(27)
              
            }}>
            
            
            <TouchableOpacity onPress={()=>navigation.navigate("CustomerModifyProfileScreen")}>
            <View style={{
              flexDirection:"row",
              alignItems:"center",
            }}>
              
              <View style={{
                width:22,
                  alignItems:'center',
                  
            
              }}>
              <ModifyProfile />
              </View>
              
              
              <Text style={{
                marginLeft:wp(25),
                color:"#000000",
                fontFamily:fontFamily.poppins400,
                fontSize:fontSize(16),
              }}>Modify Profile</Text>
            </View>
            </TouchableOpacity>
            
            
            <TouchableOpacity onPress={()=>navigation.navigate("CustomerLoginDetailsScreen")}>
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
                 fontFamily:fontFamily.poppins400,
              }}>Login Details</Text>
            </View>
            </TouchableOpacity>
            
            <TouchableOpacity onPress={()=>navigation.navigate("CustomerPrivacySetting")}>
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
            
            <TouchableOpacity onPress={()=>navigation.navigate("CustomerEmailAlertScreen")}>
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
              }}>Email & SMS Alert</Text>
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
                fontSize:fontSize(14),
                fontFamily:fontFamily.poppins500,
              }}>More Links</Text>
            </View>
            <View style={{
              marginHorizontal:wp(23),
              marginTop:hp(27)
              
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
                fontSize:fontSize(16),
                fontFamily:fontFamily.poppins400
              }}>Terms of Use</Text>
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
              }}>Privacy Policy</Text>
            </View>
            {/* </TouchableOpacity> */}
            </View>

            <View style={{
              width:"100%",
              borderWidth:1,
              borderColor:"#E4E4E4",
              marginTop:hp(39)
            }}/>

            <View style={{
              marginHorizontal:wp(20),
              marginTop:hp(25)
            }}>
              <Text style={{
                color:"#000000",
                fontSize:fontSize(16),
                fontFamily:fontFamily.poppins400, 
              }}>Log Out</Text>
            </View>



            
            
                        
            
            </ScrollView>
    </SafeAreaView>
  );
}

export default CustomerSettingScreen;