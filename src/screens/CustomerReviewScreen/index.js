import React from "react";
import { Image, View, Text,TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BlueStarIcon, Images, SavedIcon, SavedListIcon, SaveListingIcon, SettingIcon } from "../../assets";
import { fontFamily } from "../../utils/helpers";
import { fontSize, hp, wp } from "../../utils/helpers";
import { colors } from "../../utils/colors";
const CustomerReviewScreen=()=>{

   const featuredData = [
    {
      id: "1",
      image: Images.photography_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.star_image,
       blueIcon: Images.blue_icon  
    },
    {
      id: "2",
      image: Images.photo_deals_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.purple_icon,
       blueIcon: Images.blue_icon
    },
    {
      id: "3",
      image: Images.photo_deals2_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.star_image,
      blueIcon: Images.blue_icon
    },
    {
      id: "4",
      image: Images.photo_deals3_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.star_image,
      blueIcon: Images.blue_icon
    },
    {
      id: "5",
      image: Images.photo_deals2_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.star_image,
      blueIcon: Images.blue_icon
    },
    {
      id: "6",
      image: Images.photo_deals3_image,
      profile: Images.abs_studio_image,
      name: "ABS Studio",
      title: "Best Outdoor Photography\nPackage",
      price: "₹1000.00",
      rating: "4.3",
      star: Images.star_image,
       blueIcon: Images.blue_icon
    },
  
  ];
  
  return(
    <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>

      <View style={{
         marginHorizontal:wp(17),
         marginTop:hp(14),
         flexDirection:'row',
         alignItems:'center'
 
      }}>
        <Image source={Images.back_icon} style={{width:14, height:14, resizeMode:'contain'}}/>
        <View style={{flex:1, alignItems:'center'}}>
            <Text style={{
          color:'#000000',
          fontSize:fontSize(14),
          fontFamily:fontFamily.poppins400
        }}>Reviews</Text>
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

         <View style={{
                marginHorizontal:wp(17),
                 marginTop:hp(20),
                flexDirection:'row',
                 alignItems:"center" 
                 }}>
              
                  <Image source={Images.review_image} style={{width:wp(38), height:hp(38), resizeMode:'contain'}}/>
              
                  <Text style={{
                    color:"#000000",
                    fontSize:fontSize(14),
                    fontFamily:fontFamily.poppins600,
                       marginLeft:14
                      }}>Riya Shah</Text>
              
                          <Text style={{
                            color:"#C1C1C1",
                            fontSize:fontSize(10),
                            fontFamily:fontFamily.poppins400,
                            marginBottom:8,
                            marginLeft:8
                          }}>1d ago</Text>
                         </View>
              
                         {/* <View style={{
                          marginHorizontal:wp(17),
                          marginTop:hp(15),
                          flexDirection:"row",
                          alignItems:"center"
                          
                         }}>
                          <BlueStarIcon />
                           
                           <Text style={
                            {color:"#000000",
                            fontSize:fontSize(16),
                            fontFamily:fontFamily.poppins600,
                            marginLeft:wp(13)
                            }}>4.5</Text>
                         </View> */}
                        
                        <View
                        style={{
                        marginHorizontal: wp(17),
                        marginTop: hp(15),
                        flexDirection: "row",
                        alignItems: "center",
                        }}
                        >
                        <View style={{
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                        >
                        <BlueStarIcon
                          width={wp(15)} // optional
                          height={wp(15)} // optional
                        />
                        </View>
        
                        <Text
                        style={{
                          color: "#000000",
                          fontSize: fontSize(16),
                          fontFamily: fontFamily.poppins600,
                          marginLeft: wp(13),
                          textAlignVertical: "center", // helps text baseline center align
                          includeFontPadding: false, // removes Android text top/bottom padding
                        }}
                        >
                        4.5
                        </Text>
                        </View>
        
                          <View style={{
                            marginHorizontal:wp(17),
                            marginTop:hp(13)
                          }}>
                            <Text style={{
                              color:"#000000",
                              fontSize:fontSize(12),
                              fontFamily:fontFamily.poppins400,
                              lineHeight:26,
                            }}>
                              Outstanding photography service! Captured every{"\n"}
                              moment beautifully, and the USB storage option was a{"\n"}
                              convenient bonus. Highly recommend for exception{"\n"}
                              professionalism and quality shots.{"\n"}
                            </Text>
                          </View>
              
                        <View
                          style={{
                            marginHorizontal: wp(17),
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between", // left side text, right side icon
                          }}
                        >
                          {/* Left group */}
                          <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Text
                              style={{
                                color: "#000000",
                                fontSize: fontSize(14),
                                fontFamily:fontFamily.poppins400,
                              }}
                            >
                              121
                            </Text>
              
                            <Text
                              style={{
                                color: "#A5A5A5",
                                fontSize: fontSize(14),
                                fontFamily:fontFamily.poppins400,
                                // marginLeft: 3,
                              }}
                            >
                              Likes
                            </Text>
                          </View>
              
                          {/* Right side icon */}
                          <TouchableOpacity>
                          <SavedListIcon width={18.2} height={16} />
                          </TouchableOpacity>
                        </View>
                        <View style={{
                          width:"100%",
                          borderColor:"#F1F1F1",
                          borderWidth:1,
                          marginTop:hp(22)
                        }}/>
              
                        <View style={{
                          marginHorizontal:wp(17),
                           marginTop:hp(20),
                           flexDirection:'row',
                            alignItems:"center"
                             }}>
              
                          <Image source={Images.review_image} style={{width:wp(38), height:hp(38), resizeMode:'contain'}}/>
              
                          <Text style={{color:"#000000",fontSize:fontSize(14), fontFamily:fontFamily.poppins600, marginLeft:14}}>Riya Shah</Text>
              
                          <Text style={{
                            color:"#C1C1C1",
                            fontSize:fontSize(10),
                            fontFamily:fontFamily.poppins400,
                            marginBottom:8,
                            marginLeft:10
                          }}>1d ago</Text>
                         </View>
              
                         {/* <View style={{
                          marginHorizontal:wp(17),
                          marginTop:hp(20),
                          flexDirection:"row",
                          alignItems:"center"
                          
                         }}>
                          <BlueStarIcon/>
                           
                           <Text style={
                            {color:"#000000",
                            fontSize:fontSize(16),
                            fontWeight:"900",
                            marginLeft:wp(13)
                            }}>4.5</Text>
                         </View> */}
        
                        <View
                        style={{
                          marginHorizontal: wp(17),
                          marginTop: hp(15),
                          flexDirection: "row",
                          alignItems: "center",
                        }}
                      >
                        <View
                          style={{
                            justifyContent: "center",
                            alignItems: "center",
                          }}
                        >
                          <BlueStarIcon
                            width={wp(15)} // optional
                            height={wp(15)} // optional
                          />
                        </View>
        
                        <Text
                          style={{
                            color: "#000000",
                            fontSize: fontSize(16),
                            fontFamily: fontFamily.poppins600,
                            marginLeft: wp(13),
                            textAlignVertical: "center", // helps text baseline center align
                            includeFontPadding: false, // removes Android text top/bottom padding
                          }}
                        >
                          4.5
                        </Text>
                      </View>
        
              
                          <View style={{
                            marginHorizontal:wp(17),
                            marginTop:hp(13)
                          }}>
                            <Text style={{
                              color:"#000000",
                              fontSize:fontSize(12),
                              fontFamily:fontFamily.poppins400,
                              lineHeight:26
                            }}>
                              Outstanding photography service! Captured every{"\n"}
                              moment beautifully, and the USB storage option was a{"\n"}
                              convenient bonus. Highly recommend for exception{"\n"}
                              professionalism and quality shots.{"\n"}
                            </Text>
                          </View>
              
                          <View
                          style={{
                            marginHorizontal: wp(17),
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between", // left side text, right side icon
                          }}
                        >
                          {/* Left group */}
                          <View style={{ flexDirection: "row", alignItems: "center" }}>
                            <Text
                              style={{
                                color: "#000000",
                                fontSize: fontSize(14),
                                fontFamily:fontFamily.poppins400,}}
                            >
                              121
                            </Text>
              
                            <Text
                              style={{
                                color: "#A5A5A5",
                                fontSize: fontSize(14),
                                fontFamily:fontFamily.poppins400,
                                // marginLeft: 3,
                              }}
                            >
                              Likes
                            </Text>
                          </View>
              
                          {/* Right side icon */}
                           <TouchableOpacity>
                          <SavedListIcon width={18.2} height={16} />
                          </TouchableOpacity>
                        </View>
                        <View style={{
                          width:"100%",
                          borderColor:"#F1F1F1",
                          borderWidth:1,
                          marginTop:hp(22)
                        }}/>
              
              
                        <TouchableOpacity onPress={()=>console.log("press")}>
                        <View style={{
                          marginTop:hp(19),
                          alignItems:"center",
                          justifyContent:"center"
                        }}>
                          <Text style={{
                            color:"#000000",
                            fontSize:fontSize(14),
                            fontFamily:fontFamily.poppins600,
                          }}>Load More</Text>
                        </View>
                       </TouchableOpacity>
   
     
    </SafeAreaView>
  )
}
export default CustomerReviewScreen;