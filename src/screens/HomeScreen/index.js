import React,{useEffect} from "react";
import { View, Text, Image, TouchableOpacity, TextInput, Modal, StatusBar } from "react-native";
import { fontFamily, hp, wp } from "../../utils/helpers";
import { CategoryIcon, CategoryIconBlack, CategoryIconBlue, CategoryIconPurple,Images, ProxaleLogo, 

} from "../../assets";
// import { fontFamily, } from "../../utils";
import { ScrollView, FlatList } from "react-native";
import Video from "react-native-video";
import LinearGradient from "react-native-linear-gradient";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { colors } from "../../utils/colors";
import { SafeAreaView } from 'react-native-safe-area-context';
import { fontSize } from "../../utils/helpers";



const categoryData = [
  { id: "1", title: "110", image: Images.category_image },
  { id: "2", title: "129", image: Images.photography_image },
  { id: "3", title: "110", image: Images.category_image },
  { id: "4", title: "129", image: Images.photography_image },

];
const featuredData = [
  {
    id: "1",
    image: Images.photography_image,
    profile: Images.abs_studio_image,
    name: "ABS Studio",
    title: "Best Outdoor Photography\nPackage",
    price: "₹1000",
    rating: "4.3",
    star: Images.star_image,
  },
  {
    id: "2",
    image: Images.coding_image,
    profile: Images.coding_course_image,
    name: "Shah Coaching Center",
    title: "Fulltime backend\nProgramming Course",
    price: "₹20,000",
    rating: "4.3",
    star: Images.purple_icon,
  },
  {
    id: "3",
    image: Images.painting_image,
    profile: Images.fine_arts,
    name: "Fine & Arts Surat",
    title: "Professional Painting\nCourse with Certificate",
    price: "₹1000",
    rating: "4.3",
    star: Images.star_image,
  },
  {
    id: "4",
    image: Images.hospital_image,
    profile: Images.dental_image,
    name: "Nisarg Dental Studio",
    title: "Root Canal Treatment\nfor Adult",
    price: "₹3000",
    rating: "4.3",
    star: Images.star_image,
  },
];

const videosData = [
  {
    id: "1",
    thumbnail: Images.video_image,
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  },
  {
    id: "2",
    thumbnail: Images.video_image,
    videoUrl: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  },
  {
    id: "3",
    thumbnail: Images.video_image,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
  },
];

const data = [
  { id: "1", icon: <CategoryIcon />, title: "Automotive" },
  { id: "2", icon: <CategoryIconPurple />, title: "Automotive" },
  { id: "3", icon: <CategoryIconBlue />, title: "Automotive" },
  { id: "4", icon: <CategoryIconBlack />, title: "Automotive" },
  { id: "5", icon: <CategoryIcon />, title: "Automotive" },
  { id: "6", icon: <CategoryIconBlack />, title: "Automotive" },
];

const HomeScreen=() =>{
  
  const navigation = useNavigation();
  // const [activeTab, setActiveTab] = useState("home"); // default tab
  const [showVideo, setShowVideo] = useState(false);
  const [playingVideoId, setPlayingVideoId] = useState(null);
   const [selectedVideo, setSelectedVideo] = useState(null);
    useEffect(() => {
    if (selectedVideo) {
      
      StatusBar.setHidden(true, "fade");
    } else {
     
      StatusBar.setHidden(false, "fade");
    }
  }, [selectedVideo]);


  return(
  <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>

                      {/* Header Logo */}
                      <View style={{
                        // borderColor: "#8d3434ff",
                        // width: hp(375),
                        // height: "6%",
                        // width:"100%",
                        // paddingHorizontal: wp(4),
                        marginLeft: wp(22),
                        // backgroundColor:'red',
                        marginTop:hp(14),
                      }}>
                        <ProxaleLogo />
                      </View>
                     

                      {/* Search Box */}
                      <TouchableOpacity onPress={() => navigation.navigate("Search")}
                        activeOpacity={0.7}>
                     <View
                      style={{
                        borderColor: "#BBBBBB",
                        height: hp(44),
                        borderRadius: 50,
                        borderWidth: 1,
                        flexDirection: "row",
                        alignItems: "center",
                        paddingHorizontal: 20,
                        marginHorizontal:wp(17),
                        marginTop:hp(19),
                      }}
                    >
                       <Image
                          source={Images.search_icon}
                          style={{
                            height: wp(15.33),
                            width: wp(15),
                            resizeMode: "contain"
                          }}
                        />
                      <TextInput
                        style={{
                          flex: 1, // ✅ makes sure it takes available space in row
                          color: "#000000",
                          fontSize: fontSize(14),
                          fontFamily: fontFamily.poppins500,
                          includeFontPadding: false, // ✅ removes extra top space
                          textAlignVertical: "center", // ✅ centers text vertically
                          paddingVertical: 0, // ✅ removes system padding
                          paddingHorizontal: 14, 
                        }}
                        placeholderTextColor="#9F9F9F"
                        placeholder="Select Service"
                      />

                      </View>
                      </TouchableOpacity>

                       <View
                         style={{
                          height: 1,
                          backgroundColor: "#EEEEEE",
                          width: "100%",
                          marginTop: hp(17),
                        }}/>
                    <ScrollView 
                    showsVerticalScrollIndicator={false} 
                    contentContainerStyle={{ paddingBottom:hp(110),  }}
                  >
                  {/* Featured Categories */}
                  <View style={{ marginTop: hp(19) }}>
                    <Text
                      style={{
                        color: "#000000",
                        fontSize: fontSize(15),
                        fontFamily:fontFamily.poppins500,
                        marginLeft: wp(18), 
                      }}
                    >
                      Featured Categories
                    </Text>

                <FlatList
                  data={data}
                  keyExtractor={(item) => item.id}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    paddingLeft: wp(20), 
                    paddingRight: wp(20), 
                  }}
                  renderItem={({ item }) => (
                    <View style={{ alignItems: "center", marginRight: wp(30) , marginTop:hp(26)}}>
                      {item.icon}
                      <Text
                        style={{
                          marginTop: hp(10),
                          fontSize: fontSize(12),
                          fontFamily:fontFamily.poppins400,
                          color: "#000",
                        }}
                      >
                        {item.title}
                      </Text>
                    </View>   
                  )}
                />
              </View>

            {/* First Divider Line */}
               <View style={{
               width:'100%',
               borderWidth:6,
               borderColor:"#F8F6F6",
               marginTop:hp(30),}}>
              </View>

            {/* Featured Listing */}
               <View style={{ 
                marginTop: hp(25),
                marginHorizontal:wp(20)
                }}>
                    <Text style={{  
                      fontSize: fontSize(16),
                      color: "#000000",
                      fontFamily:fontFamily.poppins600
                    }}>
                      Featured Listing
                    </Text>
                   <View style={{ marginTop:hp(25),}} />
                    <FlatList
                      data={featuredData}
                      keyExtractor={(item) => item.id}
                      numColumns={2}
                      columnWrapperStyle={{ justifyContent: "space-between",  }}
                      contentContainerStyle={{}}
                      scrollEnabled={false}
                      renderItem={({ item }) => (
                      <TouchableOpacity
                        onPress={() => {
                          // Navigate to different screens based on item id
                          switch (item.id) {
                            case "1":
                              navigation.navigate("OutdoorPhotographyScreen");
                              break;
                            case "2":
                            console.log("CodingDeals");
                              break;
                            case "3":
                            console.log("PaintingDeals");
                              break;
                            case "4":
                              console.log("DentalDeals");
                              break;
                            default:
                              break;
                          }
                        }}
                          style={{
                            width: wp(161),
                            height: hp(267),
                            borderRadius: 14,
                            marginBottom: hp(19),
                            borderWidth: 1,
                            borderColor: "#E5E5E5",
                            // backgroundColor:"red",
                            overflow: "hidden",
                          }}
                        >
                          {/* Card Image */}
                          <Image
                            source={item.image}
                            style={{ width: "100%",
                               height: hp(155.87),
                                resizeMode: "cover" }}
                          />

                          {/* Profile + Name */}
                          <View style={{ 
                            flexDirection: "row", 
                            alignItems: "center", 
                            marginTop: hp(12),
                            marginLeft: wp(8),
                            //  marginHorizontal: wp(8) ,
                            //  backgroundColor:"red"
                             }}>

                            <Image source={item.profile} 
                            style={{ width: hp(18),
                             height: hp(18),
                              resizeMode: "contain"
                               }} />

                            <Text style={{
                               color: "#000",
                                fontSize: fontSize(8),
                                fontFamily:fontFamily.poppins600,
                                marginLeft: wp(7) ,
                                textAlignVertical:'center',
                                includeFontPadding:false
                                   }}>
                              {item.name}
                            </Text>
                          </View>

                          {/* Title */}
                          <Text style={{
                             color: "#000", 
                             fontSize: fontSize(10),
                             fontFamily:fontFamily.poppins500,
                              marginTop: hp(12),
                              marginLeft: wp(7),
                                // backgroundColor:"pink",
                                 }}>
                            {item.title}
                          </Text>

                          {/* Price + Rating */}
                          <View style={{
                             flexDirection: "row",
                              justifyContent: "space-between",
                               marginTop: hp(10) }}>

                            <Text style={{
                               fontSize: fontSize(12),
                                 color: "#000",
                                 fontFamily:fontFamily.poppins700,
                                  marginLeft: wp(7),
                                  // backgroundColor:'pink'
                                 }}>
                              {item.price}
                            </Text>
                            
                            <View style={{ 
                              flexDirection: "row",
                               alignItems: "center",
                                marginRight:hp(10) }}>

                              <Image source={item.star}
                               style={{ width: wp(10.53),
                                height: hp(10),
                                 marginRight: wp(8)}} />

                              <Text style={{ 
                                fontSize: fontSize(10), 
                                fontFamily:fontFamily.poppins500,
                                 color: "#000",
                                 textAlignVertical:'center',
                                 includeFontPadding:false
                                  }}>
                                {item.rating}
                              </Text>
                            </View>
                          </View>
                        </TouchableOpacity>
                      )}
                    />
                  </View>
                
                           {/* Show More Button */}
                           <TouchableOpacity>
                              <View style={{
                                marginTop: hp(21),  
                                alignSelf:"center"
                              }}>
                                <Text style={{
                                  color:"#000000",
                                  fontSize: fontSize(14),
                                  fontFamily:fontFamily.poppins400
                                }}>
                                  Show More
                                </Text>
                              </View>
                              </TouchableOpacity>

                                {/* Third Divider Line - Full Width */}
                                <View style={{
                                  width:'100%',
                                  borderWidth:6,
                                  borderColor:"#F8F6F6",
                                  marginTop:hp(21),
                                
                                }}>
                                </View>

                          {/* Popular Deals Section */}
                          <View style={{ marginTop: hp(26) }}>
                            <Text style={{
                              color:"#000000",
                              fontSize:fontSize(16),
                              fontFamily:fontFamily.poppins500,
                              marginHorizontal: wp(18),
                              // backgroundColor:'pink'
                            }}>
                              Popular Deals by Categories
                            </Text>
                            
                            <FlatList
                              data={categoryData}
                              keyExtractor={(item) => item.id}
                              horizontal
                              showsHorizontalScrollIndicator={false}
                              contentContainerStyle={{
                                paddingLeft: wp(18),  // Add left padding to content
                                paddingRight: 30, // Add right padding for better end scroll
                              }}
                              renderItem={({ item }) => (
                                <View
                                  style={{
                                    width: wp(259),
                                    height: hp(144),
                                    borderRadius: 14,
                                    overflow: "hidden",
                                    marginRight: 15, // space between cards
                                    marginTop: hp(27),
                                    position: "relative",
                                  }}
                                >
                                  <Image
                                    source={item.image}
                                    style={{
                                      width: "100%",
                                      height: "100%",
                                      resizeMode: "cover",
                                    }}
                                  />

                                  <LinearGradient
                                    colors={["#000000", "#00000000"]}
                                    start={{ x: 0, y: 0.5 }}
                                    end={{ x: 1, y: 0.5 }}
                                    style={{
                                      position: "absolute",
                                      left: 0,
                                      right: 0,
                                      top: 0,
                                      bottom: 0,
                                    }}
                                  />
                                
                                  <Text
                                    style={{
                                      position: "absolute",
                                      marginHorizontal:wp(19), 
                                      marginTop: hp(18),   
                                      color: colors.white,
                                      fontSize: fontSize(33),
                                      fontFamily:fontFamily.poppins700
                                    }}
                                  >
                                    {item.title}
                                  </Text>
                                  
                                  <Text style={{
                                    color: "#FFFFFF",
                                    fontSize: fontSize(12),
                                    position: "absolute",
                                    fontFamily:fontFamily.poppins400,
                                    marginTop: hp(58),     
                                    marginHorizontal:wp(19)       
                                  }}>
                                    Photograph Deals
                                  </Text>

                                  <TouchableOpacity 
                                  onPress={()=>navigation.navigate("PhotographyDeals")}
                                    style={{
                                      width: wp(126),
                                      height: hp(29),
                                      backgroundColor: "#FFFFFF",
                                      justifyContent: "center",
                                      alignItems: "center",
                                      borderRadius: 20,
                                      position: "absolute",  
                                      bottom: 20 ,           
                                      marginHorizontal: wp(19),         // Use left instead of marginLeft
                                      // shadowColor: "#000",  // Add shadow for better visual
                                      // shadowOffset: {
                                      //   width: 0,
                                      //   height: 2,
                                      // },
                                      // shadowOpacity: 0.25,
                                      // shadowRadius: 3.84,
                                      // elevation: 5,
                                    }}
                                  >
                                    <Text
                                      style={{
                                        color: "#000000",
                                        fontSize: fontSize(14),
                                         fontFamily:fontFamily.poppins700
                                      }}
                                    >
                                      Explore Deals
                                    </Text>
                                  </TouchableOpacity>    
                                </View>
                              )}
                            />
                          </View>
                          
                  {/* Third Divider Line - Full Width */}
                        <View style={{
                          width:'100%',
                          borderWidth:6,
                          borderColor:"#F8F6F6",
                          marginTop:hp(50),
                        }}>
                        </View>
                 
                        <View style={{marginHorizontal:hp(18)}}>
                          <Text style={{
                            color:"#000000",
                            fontSize:fontSize(16),
                            fontFamily:fontFamily.poppins500,
                            marginTop:hp(30)
                          }}
                          >What Business Owner's Says?</Text>
                        </View>

                    <FlatList
                    data={videosData}
                    horizontal
                    keyExtractor={(item) => item.id}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={{ paddingLeft: wp(18), }}
                    renderItem={({ item }) => (
                      <View
                        style={{
                          width: wp(250),
                          height: hp(170),
                          borderRadius: 14,
                          marginRight: wp(15),
                          overflow: "hidden",
                          marginTop: hp(30),
                        }}
                      >
                        <TouchableOpacity
                          onPress={() => {
                            console.log("Opening video:", item.videoUrl);
                            setSelectedVideo(item.videoUrl);
                          }}
                        >
                          <Image
                            source={item.thumbnail}
                            style={{ width: "100%", height: "100%", borderRadius: 14 }}
                          />
                          <Image
                            source={Images.play_icon}
                            style={{
                              width: 40,
                              height: 40,
                              position: "absolute",
                              top: "50%",
                              left: "50%",
                              transform: [{ translateX: -20 }, { translateY: -20 }],
                            }}
                          />
                        </TouchableOpacity>
                      </View>
                    )}
                  />

                  {/* Fullscreen Video Modal */}
                  <Modal visible={!!selectedVideo} animationType="slide" presentationStyle="fullScreen">
                    <StatusBar hidden={true} />
                    <View style={{ flex: 1, backgroundColor: "#000" }}>
                      <Video
                        source={{ uri: selectedVideo }}
                        style={{ flex: 1 }}
                        controls
                        resizeMode="contain"
                        paused={false} // 🔹 must add
                        onError={(err) => console.log("Video error:", err)}
                      />
                      <TouchableOpacity
                        style={{
                          position: "absolute",
                          top: 40,
                          right: 20,
                          backgroundColor: "rgba(255,255,255,0.3)",
                          borderRadius: 10,
                          padding: 8,
                        }}
                        onPress={() => setSelectedVideo(null)}
                      >
                        <Text style={{ color: "#fff", fontSize: fontSize(10)}}>✕</Text>
                      </TouchableOpacity>
                    </View>
                  </Modal>

                            <LinearGradient
                              colors={["#0f52ba", "#8225AF"]}
                              start={{ x: 0, y: 0 }}          
                              end={{ x: 1, y: 1 }}            
                              style={{
                                // width: wp(340),
                                height: hp(166),
                                borderRadius: 14,
                                marginTop: hp(39),
                                position: "relative",
                                marginHorizontal:wp(17),
                                // marginRight:30
                            
                              }}
                            >
                              <Image
                                source={Images.business_men}
                                style={{
                                  width: wp(144),
                                  height: hp(161),
                                  position: "absolute",
                                  right:0,
                                  bottom: 0,
                                  marginRight:wp(15),
                                  resizeMode: "cover",
                                }}
                              />

                              <View
                              style={{
                                position: "absolute",
                                top: hp(33),
                                marginLeft: wp(30),
                              }}
                            >
                              <Text
                                style={{
                                  color: colors.white,
                                  fontSize: fontSize(16),
                                  fontFamily:fontFamily.poppins500
                                  // marginBottom: 5,
                                }}
                              >
                                Running a Business?
                              </Text>

                              <Text
                                style={{
                                  color: colors.white,
                                  fontSize: fontSize(16),
                                 fontFamily:fontFamily.poppins700,// extra bold
                                  lineHeight:30
                                }}
                              >
                                Join Us and Grow
                              </Text>
                            </View>

                           <View style={{
                            width:wp(125),
                            height:hp(29),
                            borderRadius:20,
                            backgroundColor:"#FFFFFF",
                            position:'absolute',
                            bottom:hp(35),
                            marginLeft:wp(30),
                            alignItems:"center",
                            justifyContent:"center"
                           }}>
                            <Text style={{
                              color:"#000000",
                              fontFamily:fontFamily.poppins700,
                              fontSize:fontSize(14)
                            }}>Register Now</Text>
                           </View>

                                                        
                            </LinearGradient>
               
  </ScrollView>
  </SafeAreaView>
  )
}
export default HomeScreen;