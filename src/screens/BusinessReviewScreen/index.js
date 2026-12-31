import React from "react";
import { View ,ScrollView,Text,Image, TouchableOpacity} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { fontFamily } from "../../utils/helpers";
import { fontSize, hp, wp } from "../../utils/helpers";

import { BlueStarIcon, Images, StarWhiteIcon, YellowIcon, SaveListingIcon, SavedListIcon, } from "../../assets";
import { colors } from "../../utils/colors";
const BusinessReviewScreen=()=>{
  return(
    <SafeAreaView style={{flex:1, backgroundColor:colors.white}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(60),
          flexGrow: 1,
        }}> 
        <View style={{
          flexDirection:"row",
          alignItems:"center",
          marginTop:hp(14),
          marginHorizontal:wp(17)
        }}>
          <Image source={Images.back_icon} style={{width:14, height:14, resizeMode:'contain'}}/>
             <View style={{flex:1, alignItems:"center"}}>
          <Text style={{
            color:'#000000',
            fontSize:fontSize(15),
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
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginHorizontal: 17,
          marginTop: hp(15),
          // backgroundColor:"pink"
        }}
      >
        {/* Left Section */}
        <View>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
            }}
          >
            Total Review
          </Text>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(24),
              fontFamily: fontFamily.poppins700,
            }}
          >
            4.1 K
          </Text>
        </View>
      
        {/* Divider */}
        <View
          style={{
            width: 1,
            height: "100%",
            backgroundColor: "#DADADA",
            marginHorizontal: wp(54),
          }}
        />
      
        {/* Right Section */}
        <View>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
            }}
          >
           Average Ratings
          </Text>
      
          {/* Rating with star */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
            }}
          >
                <Text
            style={{
              color: "#000000",
              fontSize: fontSize(24),
              fontFamily: fontFamily.poppins700,
              textAlignVertical:"center",
              includeFontPadding:false,
            }}
          >
            4.0
          </Text>
            <YellowIcon  marginLeft={10}/>
          </View>
        </View>
      </View>
      
      <View style={{
          marginHorizontal: wp(17),
          marginTop: hp(30),
          flexDirection: "row",
          alignItems: "center",
          // backgroundColor:"red"
        }}>
          <StarWhiteIcon white/>
          {/* <StarWhiteIcon/> */}
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10), 
            fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
            marginLeft: wp(11),
      
          }}>
            5
          </Text>
          
          <View style={{
            width: wp(209),
            height: 3,
            backgroundColor: "#E0E0E0",
            borderRadius: 6,
            marginLeft: wp(18),
            marginRight: wp(62),
      
          }}>
            <View style={{
              width: wp(209),
              height: 3,
              backgroundColor: "#0045A5",
              borderRadius: 6,
            }} />
          </View>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10),
            fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
          }}>12.K
          </Text>
        </View>
      
        <View style={{
          marginHorizontal: wp(17),
          // backgroundColor:"red",
          marginTop: hp(15),
          flexDirection: "row",
          alignItems: "center"
        }}>
          <StarWhiteIcon white/>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10), 
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
            marginLeft: wp(12),
          }}>4
          </Text>
          
          <View style={{
            width: wp(209),
            height: 3,
            // backgroundColor: "#E0E0E0",
            borderRadius: 6,
            marginLeft: wp(18),
            marginRight: wp(62)
          }}>
            <View style={{
              width: wp(136),
              height: 3,
              backgroundColor: "#0069C0",
              borderRadius: 6
            }} />
          </View>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10),
            fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
          }}>9.5K
          </Text>
        </View>
      
        <View style={{
          marginHorizontal: wp(17),
          // backgroundColor:'red',
          marginTop: hp(15),
          flexDirection: "row",
          alignItems: "center"
        }}>
          <StarWhiteIcon white/>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10), 
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
            marginLeft: wp(12),
          }}>
            3
          </Text>
          
          <View style={{
            width: wp(209),
            height: 3,
            // backgroundColor: "#E0E0E0",
            borderRadius: 6,
            marginLeft: wp(18),
            marginRight: wp(62)
          }}>
            <View style={{
              width: wp(107),
              height: 3,
              backgroundColor: "#00A9B5",
              borderRadius: 6
            }} />
          </View>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10),
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
          }}>
            4K
          </Text>
        </View>
      
        <View style={{
          marginHorizontal: wp(17),
          // backgroundColor:"red",
          marginTop: hp(15),
          flexDirection: "row",
          alignItems: "center"
        }}>
          <StarWhiteIcon white/>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10), 
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
            marginLeft: wp(12),
          }}>
            2
          </Text>
          
          <View style={{
            width: wp(209),
            height: 3,
            // backgroundColor: "#E0E0E0",
            borderRadius: 6,
            marginLeft: wp(18),
            marginRight: wp(62)
          }}>
            <View style={{
              width: wp(97),
              height: 3,
              backgroundColor: "#01C698",
              borderRadius: 6
            }} />
          </View>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10),
            fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
          }}>
            2.1K
          </Text>
        </View>
      
        <View style={{
          marginHorizontal: wp(17),
          marginTop: hp(15),
          // backgroundColor:"red",
          flexDirection: "row",
          alignItems: "center"
        }}>
          <StarWhiteIcon white/>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10), 
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
            marginLeft: wp(12),
          }}>
            1
          </Text>
          
          <View style={{
            width: wp(209),
            height: 3,
            // backgroundColor: "#E0E0E0",
            borderRadius: 6,
            marginLeft: wp(18),
            marginRight: wp(62)
          }}>
            <View style={{
              width: wp(125),
              height: 3,
              backgroundColor: "#01C698",
              borderRadius: 6
            }} />
          </View>
          
          <Text style={{
            color: "#000000", 
            fontSize: fontSize(10),
             fontFamily:fontFamily.poppins500,
            textAlignVertical:"center",
            includeFontPadding:false,
          }}>
            12.K
          </Text>
        </View>
      
        <View style={{
          width:"100%",
          borderColor:"#F1F1F1",
          borderWidth:1,
          marginTop:hp(30)
        }}/>
                 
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
      
                 <View style={{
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
                    textAlignVertical:"center",
                    includeFontPadding:false,
                    marginLeft:wp(13)
                    }}>4.5</Text>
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
      
                 <View style={{
                  marginHorizontal:wp(17),
                  marginTop:hp(20),
                  flexDirection:"row",
                  alignItems:"center"
                  
                 }}>
                  <BlueStarIcon/>
                   
                   <Text style={
                    {color:"#000000",
                    fontSize:fontSize(16),
                    fontFamily:fontFamily.poppins600,
                    textAlignVertical:"center",
                    includeFontPadding:false,
                    marginLeft:wp(13)
                    }}>4.5</Text>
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
          
            </ScrollView>
    </SafeAreaView>
  )
}
export default BusinessReviewScreen;