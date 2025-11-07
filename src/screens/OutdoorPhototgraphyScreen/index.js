
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  // SafeAreaView,
  Image,
  TouchableOpacity,
  Modal,
} from "react-native";
import {
  ArrowIcon,
  BlueStarIcon,
  EllipsisThreeDotIcon,
  FollowProfileIcon,
  Images,
  ReportIcon,
  SavedListIcon,
  SaveIcon,
  SaveListingIcon,
  SendEnquiry,
  ShareProfileIcon,
  TabIcon,
  UrlIcon,
  WhiteIcon,
  YellowIcon,
} from "../../assets";
import { fontFamily, fontSize, hp, wp } from "../../utils/helpers";
import LinearGradient from "react-native-linear-gradient";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../utils/colors";
import GradientButton from "../../components/GradientButton";
import { SafeAreaView } from "react-native-safe-area-context";

const OutdoorPhotographyScreen = () => {
  const navigation = useNavigation();
  const [showPopup, setShowPopup] = useState(false);
    const [rotated, setRotated] = useState(false); // ✅ condition state

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <ScrollView
                      showsVerticalScrollIndicator={false}
                      contentContainerStyle={{
                        paddingBottom: hp(20),
                        flexGrow: 1,
                      }}>
                        
      {/* Image Container */}
      <View style={{ width: "100%", height: hp(361) }}>
        {/* Image */}
        <Image
          source={Images.outdoor_photography_image}
          style={{
            width: "100%",
            height: "100%",
            resizeMode: "cover",
          }}
        />

        {/* Gradient Overlay */}
        <LinearGradient
          colors={["#00000000", "#00000000"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
          }}
        />

        {/* Top Icons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            position: "absolute",
            top: hp(15),
            left: wp(12),
            right: wp(19),
          }}
        >
          {/* Back */}
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            style={{
              width: 36,
              height: 36,
              borderRadius: 20,
              backgroundColor: "rgba(0,0,0,0.12)",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ArrowIcon width={16.41} height={16.41} fill="#000" />
          </TouchableOpacity>

          {/* Save + 3 Dots */}
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TouchableOpacity
              style={{
                width: 36,
                height: 36,
                borderRadius: 20,
                backgroundColor: "rgba(0,0,0,0.12)",
                alignItems: "center",
                justifyContent: "center",
                marginRight: wp(10),
              }}
            >
              <SaveIcon width={18.61} height={16.55} fill="#000" />
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                width: 36,
                height: 36,
                borderRadius: 20,
                backgroundColor: "rgba(0,0,0,0.12)",
                alignItems: "center",
                justifyContent: "center",
              }}
              onPress={() => setShowPopup(true)}
            >
              <EllipsisThreeDotIcon width={4.18} height={16.55} fill="#000" />
            </TouchableOpacity>
          </View>
        </View>
      </View>

    {/* Title Below Image */}
      <View style={{ marginTop: hp(24), marginHorizontal: wp(18) }}>
        <Text
          style={{
            color: "#000000",
            fontSize: fontSize(20),
           fontFamily:fontFamily.poppins600
          }}
        >
          Outdoor Photography Package
        </Text>
      </View> 

<View
    style={{
      marginTop: hp(15),
      marginHorizontal: wp(18),
      flexDirection: "row",
      alignItems: "center",
    }}>
    {/* First Star */}
    <YellowIcon style={{ marginRight: wp(11),width:wp(18.95), height:hp(18) }} />

    {/* Second Star */}
    <YellowIcon style={{ marginRight: wp(11),width:wp(18.95), height:hp(18) }} />

    {/* Third Star */}
    <YellowIcon  style={{ marginRight: wp(11),width:wp(18.95), height:hp(18) }}/>

    {/* Four Star */}
    <YellowIcon  style={{ marginRight: wp(11),width:wp(18.95), height:hp(18) }}/>

    {/* Five Star */}{/* Third Star */}
    <WhiteIcon style={{ marginRight: wp(18),width:wp(18.95), height:hp(18) }}/>

    <Text style={{color:"#000000",
        fontSize:fontSize(16),
        fontFamily:fontFamily.poppins600,
        textAlignVertical:"center",
         includeFontPadding: false, 
        }}>4.0</Text>
</View>

  <View
    style={{
      marginTop: hp(28),
      marginHorizontal: wp(19),
      flexDirection: "row",
      alignItems: "center",
    }}
  >
    {/* Discounted Price */}
    <Text
      style={{
        color: "#000000",
        fontSize: fontSize(24),
       fontFamily:fontFamily.poppins500
      }}
    >
      ₹ 1000.00
    </Text>

    {/* Original Price with Strike-through */}
    <Text
      style={{
        color: "#8C8C8C",
        fontSize: fontSize(18),
        fontFamily:fontFamily.poppins500,
        marginLeft: wp(13),
        textDecorationLine: "line-through", 
      }}
    >
      ₹ 1400.00
    </Text>

    {/* Discount Percentage */}
    <Text
      style={{
        fontSize: fontSize(18),
        fontFamily:fontFamily.poppins500,
        color: "#8225AF",
        marginLeft: wp(17),
      }}
    >
      30% Off
    </Text>
  </View>

<View style={{
    width:'100%',
    borderWidth:1,
    borderColor:"#E6E6E6",
    marginTop:hp(30)
  }}></View>

  <View style={{
    marginHorizontal:wp(18),
    marginTop:hp(19)
  }}>
    <Text style={{
      color:"#000000",
      fontSize:fontSize(16),
     fontFamily:fontFamily.poppins600
    }}>Service Details</Text>
  </View>

  <View style={{
    marginHorizontal:wp(18),
    marginTop:hp(15),

  }}>
    <Text style={{
      fontSize:fontSize(13),
      fontFamily:fontFamily.poppins400,
      color:"#000000",
      lineHeight:26
    }}>Capture the beauty of nature with our outdoor{"\n"}
       photography services. Let us frame your{"\n"}
       moments against breathtaking landscapes,{"\n"}
       creating timeless memories under the open sky.{"\n"}
       Book your session for stunning, natural imagery{"\n"}
       that tells your{"\n"}
        
  </Text>
</View>

    <TouchableOpacity
    onPress={() => setRotated(!rotated)} // click event
    activeOpacity={0.7}
  >
  <View style={{
    marginTop:hp(5),
    // marginHorizontal:wp(25),
    alignSelf:"center",
      transform: [
    { rotate: rotated ? "90deg" : "0deg" }, 
  ],
  }}>
    <TabIcon width={6.71} height={11.31}/>
  </View>
  </TouchableOpacity>
  

<View style={{
    width:'100%',
    borderWidth:1,
    borderColor:"#E6E6E6",
    marginTop:hp(15)
}}></View>
  
<View style={{
    marginHorizontal:wp(18),
    marginTop:hp(21),
    flexDirection:"row",
    alignItems:'center',
    justifyContent:"space-between",
    //  backgroundColor:"pink"

  }}>
    <Text style={{
      color:"#000000",
      fontSize:fontSize(16),
    fontFamily:fontFamily.poppins600
     
      
    }}>2,332 Review</Text>

    <View style={{
      flexDirection:"row",
      alignItems:"center"
    }}>
      {/* First Star */}
      <YellowIcon style={{height:hp(18), width:wp(18.95)}}/>

      <Text style={{
        color:"#000000", 
        fontSize:fontSize(16), 
        fontFamily:fontFamily.poppins600 ,
        marginLeft:wp(12),
         textAlignVertical:"center",
         includeFontPadding: false, 
          }}>4.0</Text>
    </View>
 </View>

<View style={{
    marginHorizontal:wp(17),
    marginTop:hp(24),
    flexDirection:'row',
    alignItems:"center" ,
    // backgroundColor:"pink"
    }}>
  <Image source={Images.review_image} style={{width:hp(38), height:hp(38), resizeMode:'contain'}}/>
          
  <Text style={{color:"#000000",
    fontSize:fontSize(14), 
    fontFamily:fontFamily.poppins600,
     marginLeft:wp(14)
     }}>Riya Shah
  </Text>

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
   <BlueStarIcon/>
                       
  <Text style={
  {color:"#000000",
  fontSize:fontSize(16),
 fontFamily:fontFamily.poppins600,
  marginLeft:wp(13),
  textAlignVertical:"center",
  includeFontPadding: false, 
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
      justifyContent: "space-between",
      // marginTop:18
    //  backgroundColor:'red'
  }}>
      {/* Left group */}
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <Text
          style={{
            color: "#000000",
            fontSize: fontSize(14),
            fontFamily:fontFamily.poppins400
              }}>
              121
          </Text>

          <Text
              style={{
                color: "#A5A5A5",
                fontSize: fontSize(14),
                 fontFamily:fontFamily.poppins400
                // marginLeft: 3,
              }}>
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
  }}
/>
<View style={{
      marginHorizontal:wp(17),
        marginTop:hp(20),
        flexDirection:'row',
        alignItems:"center"
          }}>
  <Image source={Images.review_image} style={{width:hp(38), height:hp(38), resizeMode:'contain'}}/>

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
  fontWeight:"400",
  marginBottom:8,
  marginLeft:8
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
    marginLeft:wp(13),
    marginLeft: wp(13),
    textAlignVertical: "center", // helps text baseline center align
    includeFontPadding: false, // removes Android text top/bottom padding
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
        justifyContent: "space-between", 
            }}>
        {/* Left group */}
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text
            style={{
              color: "#000000",
              fontSize: fontSize(14),
                fontFamily:fontFamily.poppins400,
                }}>
                121
            </Text>

            <Text
                style={{
                  color: "#A5A5A5",
                  fontSize: fontSize(14),
                    fontFamily:fontFamily.poppins400,
                }}>
                Likes
            </Text>
</View>
                      
    {/* Right side icon */}
      <TouchableOpacity>
      <SavedListIcon width={18.2} height={16} />
      </TouchableOpacity>
    </View>
    
<View style={{
      // marginHorizontal:wp(25),
      marginTop:hp(40),
      alignItems:"center",
      justifyContent:"center",
    }}>
      <Text style={{
        color:"#000000",
          fontFamily:fontFamily.poppins600,
        fontSize:fontSize(14)
      }}>More Reviews</Text>
    </View>
<View style={{
          width:'100%',
          borderWidth:1,
          borderColor:"#E6E6E6",
          marginTop:hp(13)
}}></View>  

<View style={{
  marginTop:hp(19),
  marginHorizontal:wp(17)
  }}>
      <Text style={{
        color:"#000000",
          fontFamily:fontFamily.poppins600,
        fontSize:fontSize(14)
      }}>FAQs</Text>
      </View>   

<View style={{
      marginTop:hp(27),
      marginHorizontal:wp(17),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between",
      // backgroundColor:"red"
    }}>

      <Text style={{
        fontSize:fontSize(12),
        fontFamily:fontFamily.poppins400,
        color:"#000000"
      }}>Is my payment information secure?</Text>
    <TouchableOpacity
      onPress={() => setRotated(!rotated)} 
      activeOpacity={0.7}
    >   

    <View style={{alignItems:"center",flexDirection:'row',  transform: [
        { rotate: rotated ? "90deg" : "0deg" }, // conditionally rotate
      ],}}>
      <TabIcon width={6.02} height={10.62}/>
        </View>
    </TouchableOpacity>
</View>   
    

  <View style={{
    marginTop:hp(36),
    marginHorizontal:wp(17),
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between"
  }}>

    <Text style={{
      fontSize:fontSize(12),
      fontFamily:fontFamily.poppins400,
      color:"#000000"
    }}>Can I track my order?</Text>

    <TouchableOpacity
    onPress={() => setRotated(!rotated)} // click event
    activeOpacity={0.7}
  >   
  <View style={{alignItems:"center",flexDirection:'row',  transform: [
      { rotate: rotated ? "90deg" : "0deg" }, // conditionally rotate
    ],}}>
    <TabIcon width={6.02} height={10.62}/>
      </View>
  </TouchableOpacity>
</View>   

  <View style={{
      marginTop:hp(36),
      marginHorizontal:wp(17),
      flexDirection:"row",
      alignItems:"center",
      justifyContent:"space-between"
    }}>

      <Text style={{
        fontSize:fontSize(12),
          fontFamily:fontFamily.poppins400,
        color:"#000000"
      }}>What fees are associated with placing an order?</Text>

      <TouchableOpacity
      onPress={() => setRotated(!rotated)} // click event
      activeOpacity={0.7}
    >   
    <View style={{alignItems:"center",flexDirection:'row',  transform: [
        { rotate: rotated ? "90deg" : "0deg" }, // conditionally rotate
      ],}}>
      <TabIcon width={6.02} height={10.62}/>
        </View>
    </TouchableOpacity>
  </View>   

  <View style={{
    marginTop:hp(36),
    marginHorizontal:wp(17),
    flexDirection:"row",
    alignItems:"center",
    justifyContent:"space-between"
  }}>

    <Text style={{
      fontSize:fontSize(12),
        fontFamily:fontFamily.poppins400,
      color:"#000000"
    }}>Do I need an account to place an order?</Text>

    <TouchableOpacity
    onPress={() => setRotated(!rotated)} // click event
    activeOpacity={0.7}
  >   
  <View style={{alignItems:"center",flexDirection:'row',  transform: [
      { rotate: rotated ? "90deg" : "0deg" }, // conditionally rotate
    ],}}>
    <TabIcon width={6.02} height={10.62}/>
      </View>
  </TouchableOpacity>
  </View>  

  <View style={{
  width:"100%",
  borderColor:"#F6F6F6",
  borderWidth:4,
  marginTop:hp(47)
  }}/>   

  { /* both Button */} 

    <View
    style={{
      marginTop: hp(48),
      marginHorizontal: wp(17),
      flexDirection: "row",
      alignItems: "center",
      justifyContent:'space-between'
      // backgroundColor:"red"
    }}
  >
    {/* Gradient Enquiry Button */}
    <GradientButton
      title={"Enquiry"}
      buttonStyle={{ width: wp(161), height: hp(50) }}
    />

  {/* Gradient Border Place Order Button */}
    
      <GradientButton
      type="outline"
    title={"Place Order"}
    onPress={()=>navigation.navigate("SummaryScreen")}
    
      buttonStyle={{width:wp(161),}}/>
    </View>
      
      {/* Popup (Modal) */}
      <Modal
        transparent
        visible={showPopup}
        animationType="slide"
        onRequestClose={() => setShowPopup(false)}
      >
        <TouchableOpacity
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.3)",
            justifyContent: "flex-end",
          }}

          activeOpacity={2}
          onPressOut={() => setShowPopup(false)}
        >
          <View style={{
                backgroundColor:colors.white,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                width:"100%",
                height:hp(406)
              }}>
                   <View style={{flexDirection:"row", alignItems:"center",marginTop:hp(25),marginHorizontal:wp(26),
                  //  backgroundColor:"red"
                       }}>
                        <View style={{
                            width:22,
                            // backgroundColor:'pink',
                            alignItems:'center'

                          }}>
                        <SaveListingIcon />
                        </View>
                     <Text style={{
                       color:"#000000",
                       fontSize:fontSize(16),
                       fontFamily:fontFamily.poppins400,
                       marginLeft:wp(21)
                     }}>Save Listing</Text>
                   </View>
         
                   <View style={{flexDirection:"row", alignItems:"center",marginTop:hp(25),marginHorizontal:wp(26),
                        // backgroundColor:"red"
                        }}>
                          <View style={{
                            width:22,
                            // backgroundColor:'pink',
                             alignItems:'center'
                          }}>
                        <UrlIcon/>
                        </View>
                     <Text style={{
                       color:"#000000",
                      fontSize:fontSize(16),
                       fontFamily:fontFamily.poppins400,
                        marginLeft:wp(21)
                     }}>Copy URL</Text>
                   </View>
                   <View style={{flexDirection:"row", alignItems:"center",marginTop:hp(25),marginHorizontal:wp(26),
                  //  backgroundColor:"red",
                       }}>
                         <View style={{
                            width:22,
                            // backgroundColor:'pink',
                             alignItems:'center'
                          }}>
                      <FollowProfileIcon />
                      </View>
                     <Text style={{
                       color:"#000000",
                       fontSize:fontSize(16),
                       fontFamily:fontFamily.poppins400,
                       marginLeft:wp(21)

                     }}>Follow Profile</Text>
                   </View>
                   <View style={{
                     width:"100%",
                     borderWidth:1,
                     borderColor:"#EDEDED",
                     marginTop:hp(22)
                   }}>
                   </View>
                   <View style={{ flexDirection: "row", marginTop: hp(25), marginHorizontal: wp(26), 
                  //  backgroundColor:"red" 
                    
                   }}>
                     
                       <View style={{
                            width:22,
                            // backgroundColor:'pink',
                             alignItems:'center'
                          }}>
                     <ShareProfileIcon style={{ marginTop: 7,}}  />
                     </View>
         
                     {/* Text column */}
                     <View style={{ flexDirection: "column", 
                      marginLeft: wp(21)
                      }}>
                       <Text
                         style={{
                         color: "#000000",
                        fontSize:fontSize(16),
                       fontFamily:fontFamily.poppins400,
                         }}
                       >
                         Share Profile
                       </Text>
         
                       <Text
                         style={{
                           color: "#C1C1C1",
                          fontSize:fontSize(12),
                          fontFamily:fontFamily.poppins400,
                           marginTop: hp(6),
                         }}
                       >
                         Share on different social media
                       </Text>
                     </View>
                   </View>
         
                  <View style={{ flexDirection: "row", marginTop: hp(14), marginHorizontal: wp(26),
                  // backgroundColor:"red" 
                    
                  }}>
                   {/* Icon with manual top adjustment */}
                   
                       <View style={{
                            width:22,
                            // backgroundColor:'pink',
                             alignItems:'center'
                          }}>
                   <ReportIcon style={{ marginTop: 8,}} />
                   </View>
         
                   {/* Text column */}
                   <View style={{ flexDirection: "column",
                    marginLeft: wp(21)

                    }}>
                     <Text
                       style={{
                         color: "#000000",
                        fontSize:fontSize(16),
                       fontFamily:fontFamily.poppins400,
                       }}
                     >
                       Report
                     </Text>
         
                     <Text
                       style={{
                         color: "#C1C1C1",
                        fontSize:fontSize(12),
                       fontFamily:fontFamily.poppins400,
                         marginTop: hp(4),
                       }}
                     >
                     Your report will be anonymous.
                     </Text>
                   </View>
                 </View>
         
                  <View style={{
                     width:"100%",
                     borderWidth:1,
                     borderColor:"#EDEDED",
                     marginTop:hp(22)
                   }}></View>
         
                    <View style={{flexDirection:"row", alignItems:"center",marginHorizontal:wp(26),
                    // backgroundColor:"red"
                    marginTop:hp(24)
                      }}>
                         <View style={{
                            width:22,
                            // backgroundColor:'pink',
                             alignItems:'center'
                          }}>
                  <SendEnquiry/>
                  </View>
                     <Text style={{
                       color:"#000000",
                     fontSize:fontSize(16),
                      fontFamily:fontFamily.poppins400,
                       marginLeft:wp(21)
                     }}>Send Enquiry</Text>
                   </View>
                   
                   </View>
          
        </TouchableOpacity>
      </Modal>
      </ScrollView>
     </SafeAreaView> 
  );
};

export default OutdoorPhotographyScreen;
