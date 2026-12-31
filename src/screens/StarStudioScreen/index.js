import React, {useState} from 'react';
import {
  Image,
  TouchableOpacity,
  Modal,
  View,
  Text,
  FlatList,
  ScrollView,
} from 'react-native';
import {
  ArrowIcon,
  BlueStarIcon,
  EllipsisThreeDotIcon,
  FollowProfileIcon,
  Images,
  ReportIcon,
  SavedListIcon,
  SearchIcon,
  SendEnquiry,
  ShareProfileIcon,
  StarWhiteIcon,
  UrlIcon,
  YellowIcon,
} from '../../assets';
import {hp, wp} from '../../utils/helpers';
import MaskedView from '@react-native-masked-view/masked-view';
import LinearGradient from 'react-native-linear-gradient';
import {colors} from '../../utils/colors';
import {useNavigation} from '@react-navigation/native';
import {fontFamily} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontSize} from '../../utils/helpers';

const StarStudioScreen = () => {
  const navigation = useNavigation();
  const [showPopup, setShowPopup] = useState(false); // ✅ condition state
  const [activeTab, setActiveTab] = useState('Services'); // default active
  const tabs = ['Services', 'About', 'Reviews'];
  const featuredData = [
    {
      id: '1',
      image: Images.photography_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
    {
      id: '2',
      image: Images.photo_deals_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
    {
      id: '3',
      image: Images.photo_deals2_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
    {
      id: '4',
      image: Images.photo_deals3_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
    {
      id: '5',
      image: Images.images_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
    {
      id: '6',
      image: Images.images2_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.purple_icon,
    },
  ];

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <ScrollView
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{flexGrow: 1, paddingBottom: hp(50)}}
        nestedScrollEnabled={true} // 👈 add this
      >
        <View>
          <Image
            source={Images.star_studio_profile_image}
            style={{width: '100%', height: hp(138)}}
          />
          {/* Gradient overlay */}
          <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.5)']}
            start={{x: 0, y: 0}}
            end={{x: 0, y: 1}}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: hp(138),
            }}
          />
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'absolute',
              marginTop: hp(12),
              left: wp(12),
              right: wp(12),
            }}>
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{
                width: 36,
                height: 36,
                borderRadius: 20,
                backgroundColor: 'rgba(0,0,0,0.12)',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <ArrowIcon width={16.41} height={16.41} fill="#000" />
            </TouchableOpacity>

            {/* Right side: Search + 3 dots */}
            <View style={{flexDirection: 'row', alignItems: 'center'}}>
              {/* Search */}
              <TouchableOpacity
                onPress={() => navigation.navigate('Search')}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 20,
                  backgroundColor: 'rgba(0,0,0,0.12)',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: wp(10),
                }}>
                <SearchIcon width={16.92} height={16.55} fill="#000" />
              </TouchableOpacity>
              {/* 3 Dots */}
              <TouchableOpacity
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 20,
                  backgroundColor: 'rgba(0,0,0,0.12)',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                onPress={() => setShowPopup(true)}>
                <EllipsisThreeDotIcon width={4.18} height={16.55} fill="#000" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Popup (Modal) */}
        <Modal
          transparent
          visible={showPopup}
          animationType="slide"
          onRequestClose={() => setShowPopup(false)}>
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.3)',
              justifyContent: 'flex-end',
            }}
            activeOpacity={1}
            onPressOut={() => setShowPopup(false)} // ✅ click outside to close
          >
            <View
              style={{
                backgroundColor: colors.white,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                width: '100%',
                height: hp(349),
                // backgroundColor:"pink"
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: hp(24),
                  marginHorizontal: wp(24),
                }}>
                <View
                  style={{
                    width: 25,
                    // backgroundColor:"pink",
                    alignItems: 'center',
                  }}>
                  <UrlIcon />
                </View>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                    marginLeft: wp(21),
                  }}>
                  Copy URL
                </Text>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: hp(24),
                  marginHorizontal: wp(24),
                }}>
                <View
                  style={{
                    width: 25,
                    // backgroundColor:"pink",
                    alignItems: 'center',
                  }}>
                  <FollowProfileIcon />
                </View>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                    marginLeft: wp(21),
                  }}>
                  Follow Profile
                </Text>
              </View>
              <View
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#EDEDED',
                  marginTop: hp(24),
                }}></View>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: hp(24),
                  marginHorizontal: wp(24),
                }}>
                <View
                  style={{
                    width: 25,
                    // backgroundColor:"pink",
                    alignItems: 'center',
                  }}>
                  <ShareProfileIcon style={{marginTop: 7}} />
                </View>
                <View style={{flexDirection: 'column', marginLeft: wp(21)}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(16),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    Share Profile
                  </Text>

                  <Text
                    style={{
                      color: '#C1C1C1',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins400,
                      // marginTop: hp(6),
                    }}>
                    Share on different social media
                  </Text>
                </View>
              </View>

              <View
                style={{
                  flexDirection: 'row',
                  marginTop: hp(14),
                  marginHorizontal: wp(24),
                }}>
                {/* Icon with manual top adjustment */}
                <View
                  style={{
                    width: 25,
                    // backgroundColor:"pink",
                    alignItems: 'center',
                  }}>
                  <ReportIcon style={{marginTop: 7}} />
                </View>

                {/* Text column */}
                <View style={{flexDirection: 'column', marginLeft: wp(21)}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(16),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    Report
                  </Text>

                  <Text
                    style={{
                      color: '#C1C1C1',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins400,
                      // marginTop: hp(6),
                    }}>
                    Your report will be anonymous.
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#EDEDED',
                  marginTop: hp(24),
                }}></View>

              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginTop: hp(24),
                  marginHorizontal: wp(24),
                }}>
                <View
                  style={{
                    width: 25,
                    // backgroundColor:"pink",
                    alignItems: 'center',
                  }}>
                  <SendEnquiry />
                </View>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins400,
                    marginLeft: wp(21),
                  }}>
                  Send Enquiry
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </Modal>

        {/* ✅ Profile Circle + Info (no absolute, marginTop used) */}
        <View
          style={{
            marginTop: -hp(50), // overlap banner slightly
            alignSelf: 'center',
            width: wp(100),
            height: wp(100),
          }}>
          <Image
            source={Images.star_studio_circle_image}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: wp(50),
            }}
          />
        </View>

        {/* Name + Tick */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            marginTop: hp(4),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(20),
              fontFamily: fontFamily.poppins600,
              textAlignVertical: 'center',
              includeFontPadding: false,
            }}>
            Star Studio
          </Text>
          <Image
            source={Images.blue_icon}
            style={{
              width: wp(11.75),
              height: hp(12),
              marginLeft: wp(7),
            }}
          />
        </View>

        {/* Three text in one row */}
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            alignSelf: 'center',
            marginTop: hp(10),
          }}>
          <View
            style={{
              width: wp(110),
              height: hp(20),
              borderRadius: 10,
              backgroundColor: '#EDFBFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: wp(8),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(9),
                color: '#000000',
              }}>
              Document Verified
            </Text>
          </View>

          <View
            style={{
              width: wp(60),
              height: hp(20),
              borderRadius: 10,
              backgroundColor: '#EDFBFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: wp(8),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(9),
                color: '#000000',
              }}>
              KYC Done
            </Text>
          </View>

          <View
            style={{
              width: wp(80),
              height: hp(20),
              borderRadius: 10,
              backgroundColor: '#EDFBFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: wp(8),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins500,
                fontSize: fontSize(9),
                color: '#000000',
              }}>
              High Ratings
            </Text>
          </View>
        </View>

        {/* Followers / Listing / Ratings */}
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: wp(279),
            alignSelf: 'center',
            marginTop: hp(18),
            // backgroundColor:"pink"
          }}>
          {/* First Pair */}
          <View style={{flexDirection: 'column', alignItems: 'center'}}>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
              }}>
              2.5M
            </Text>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(10),
                fontFamily: fontFamily.poppins500,
                // marginTop:3
              }}>
              Followers
            </Text>
          </View>

          {/* Second Pair */}
          <View style={{flexDirection: 'column', alignItems: 'center'}}>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
              }}>
              2.5M
            </Text>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(10),
                fontFamily: fontFamily.poppins500,
                // marginTop:3
              }}>
              Total Listings
            </Text>
          </View>

          {/* Third Pair */}
          <View style={{flexDirection: 'column', alignItems: 'center'}}>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins600,
              }}>
              4.5M
            </Text>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(10),
                fontFamily: fontFamily.poppins500,
                // marginTop:3
              }}>
              Ratings
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View
          style={{
            marginTop: hp(24),
            width: '100%',
            borderColor: '#F8F8F8',
            borderWidth: 1,
          }}
        />

        {/* Tabs */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: hp(18),
          }}>
          {tabs.map(tab => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                style={{alignItems: 'center', flex: 1}}>
                {isActive ? (
                  <MaskedView
                    style={{flexDirection: 'row', height: 20}}
                    maskElement={
                      <View
                        style={{
                          backgroundColor: 'transparent',
                          flex: 1,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}>
                        <Text
                          style={{
                            fontSize: fontSize(14),
                            fontFamily: fontFamily.poppins500,
                            color: 'black',
                          }}>
                          {tab}
                        </Text>
                      </View>
                    }>
                    <LinearGradient
                      colors={['#8225AF', '#0F52BA']}
                      start={{x: 0, y: 0}}
                      end={{x: 1, y: 0}}
                      style={{flex: 1, height: 20}}
                    />
                  </MaskedView>
                ) : (
                  <Text
                    style={{
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins500,
                      color: '#000',
                    }}>
                    {tab}
                  </Text>
                )}

                {/* underline */}
                {isActive ? (
                  <LinearGradient
                    colors={['#8225AF', '#0F52BA']}
                    start={{x: 0, y: 0}}
                    end={{x: 1, y: 0}}
                    style={{
                      height: 2,
                      width: '100%',
                      marginTop: 18,
                    }}
                  />
                ) : (
                  <View
                    style={{
                      height: 1,
                      width: '100%',
                      backgroundColor: '#F8F8F8',
                      marginTop: 18,
                    }}
                  />
                )}
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Content based on active tab */}
        <View style={{marginTop: hp(20)}}>
          {activeTab === 'Services' && (
            <FlatList
              data={featuredData}
              keyExtractor={item => item.id}
              numColumns={2} // 2 cards per row
              columnWrapperStyle={{justifyContent: 'space-between'}}
              contentContainerStyle={{
                paddingBottom: hp(50),
                paddingHorizontal: wp(22),
              }}
              scrollEnabled={false}
              renderItem={({item}) => (
                <TouchableOpacity
                  //  onPress={() => {
                  //    // Navigate to different screens based on item id
                  //    switch (item.id) {
                  //      case "1":
                  //        console.log("PhotographyDeals");
                  //        break;
                  //      case "2":
                  //        console.log("CodingDeals");
                  //        break;
                  //      case "3":
                  //        console.log("PaintingDeals");
                  //        break;
                  //      case "4":
                  //        console.log("DentalDeals");
                  //        break;
                  //      default:
                  //        break;
                  //    }
                  //  }}
                  style={{
                    width: wp(163),
                    height: hp(237),
                    borderRadius: 14,
                    marginBottom: hp(19),
                    borderWidth: 1,
                    borderColor: '#E5E5E5',
                    overflow: 'hidden',
                  }}>
                  {/* Card Image */}
                  <Image
                    source={item.image}
                    style={{
                      width: '100%',
                      height: hp(156),
                      resizeMode: 'cover',
                    }}
                  />

                  {/* Profile + Name */}
                  {/* <View style={{ flexDirection: "row", alignItems: "center", marginTop: hp(5), marginLeft: wp(8) }}>
      <Image source={item.profile} style={{ width: wp(18), height: hp(18), resizeMode: "contain" }} />
      <Text style={{ color: "#000", fontSize: 10, fontWeight: "500", fontFamily: fontFamily.semibold, marginLeft: wp(5) }}>
        {item.name}
      </Text>
    </View> */}

                  {/* Title */}
                  <Text
                    style={{
                      color: '#000',
                      fontSize: fontSize(10),
                      fontFamily: fontFamily.poppins500,
                      marginTop: 12,
                      marginLeft: 8,
                    }}>
                    {item.title}
                  </Text>

                  {/* Price + Rating */}
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 10,
                      // backgroundColor:"red"
                    }}>
                    <Text
                      style={{
                        fontSize: fontSize(12),
                        fontFamily: fontFamily.poppins600,
                        color: '#000',
                        marginLeft: 10,
                      }}>
                      {item.price}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        marginRight: 10,
                      }}>
                      <Image
                        source={item.star}
                        style={{
                          width: wp(10.53),
                          height: hp(10),
                          marginRight: 6,
                        }}
                      />

                      <Text
                        style={{
                          fontSize: fontSize(10),
                          fontFamily: fontFamily.poppins400,
                          textAlignVertical: 'center',
                          includeFontPadding: false,
                          color: '#000',
                        }}>
                        {item.rating}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}

          {activeTab === 'About' && (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingBottom: hp(50),
                flexGrow: 1,
              }}>
              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(10),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins600,
                  }}>
                  Business Description
                </Text>
              </View>

              <View
                style={{
                  marginLeft: wp(17),
                  marginRight: wp(18),
                  marginTop: hp(20),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(13),
                    fontFamily: fontFamily.poppins400,
                    lineHeight: 26,
                  }}>
                  At Star Studio, we believe that every moment is{'\n'}a story
                  waiting to be told. As a dedicated{'\n'}
                  videography and photography studio, we are{'\n'}
                  passionate about capturing the essence of your{'\n'}
                  special moments with creativity, precision, {'\n'}
                  and a keen eye for detail.
                </Text>
              </View>

              <View
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#E6E6E6',
                  marginTop: hp(22),
                }}></View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(22),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                  }}>
                  Our Services
                </Text>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: hp(18),
                    marginHorizontal: wp(10),
                  }}>
                  {/* Dot */}
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      marginRight: wp(8),
                      color: '#000000',
                    }}>
                    {'\u2022'}
                  </Text>

                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      textAlignVertical: 'center',
                      includeFontPadding: false,
                    }}>
                    Studio Photograph
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: hp(5),
                    marginHorizontal: wp(10),
                  }}>
                  {/* Dot */}
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      marginRight: wp(8),
                      color: '#000000',
                    }}>
                    {'\u2022'}
                  </Text>

                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      textAlignVertical: 'center',
                      includeFontPadding: false,
                    }}>
                    Event Photography{' '}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: hp(10),
                    marginHorizontal: wp(10),
                  }}>
                  {/* Dot */}
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      marginRight: wp(8),
                      color: '#000000',
                    }}>
                    {'\u2022'}
                  </Text>

                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      textAlignVertical: 'center',
                      includeFontPadding: false,
                    }}>
                    Traditional Portrait{' '}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'flex-start',
                    marginTop: hp(10),
                    marginHorizontal: wp(10),
                  }}>
                  {/* Dot */}
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      color: '#000000',
                      lineHeight: 23,
                      marginRight: wp(8),
                    }}>
                    {'\u2022'}
                  </Text>

                  <Text
                    style={{
                      flex: 1, // 👈 text takes remaining width
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      textAlignVertical: 'center',
                      includeFontPadding: false,
                      lineHeight: 22,
                    }}>
                    Photography Lifestyle Photography Creative Photography
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginTop: hp(10),
                    marginHorizontal: wp(10),
                  }}>
                  {/* Dot */}
                  <Text
                    style={{
                      fontSize: fontSize(18),
                      marginRight: wp(8),
                      color: '#000000',
                    }}>
                    {'\u2022'}
                  </Text>

                  <Text
                    style={{
                      color: '#000000',
                      fontFamily: fontFamily.regular,
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                      textAlignVertical: 'center',
                      includeFontPadding: false,
                    }}>
                    Product Photography
                  </Text>
                </View>
              </View>

              <View
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#E6E6E6',
                  marginTop: hp(30),
                }}></View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(18),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(15),
                    fontFamily: fontFamily.poppins600,
                  }}>
                  Our Terms of Services
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(18),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    lineHeight: 26,
                    fontSize: fontSize(13),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Welcome to Happymilan.com, your personal{'\n'}
                  matchmaking platform. This Agreement sets out{'\n'}
                  the legally binding terms for your use of the Site{'\n'}
                  and by membership. This Agreement may be{'\n'}
                  modified Happymilan.com from time to time.{'\n'}
                  The membership and rights of admissions are{'\n'}
                  reserved
                </Text>
              </View>

              <View
                style={{
                  width: '100%',
                  borderWidth: 1,
                  borderColor: '#E6E6E6',
                  marginTop: hp(28),
                }}></View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(28),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins600,
                  }}>
                  Contact Details
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: 17,
                  marginTop: hp(22),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Location
                </Text>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins500,
                    lineHeight: 20,
                  }}>
                  Ahmedabad, Gujarat 342213, India
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: 17,
                  marginTop: hp(27),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Email
                </Text>

                <Text
                  style={{
                    color: '#0F52BA',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins500,
                    lineHeight: 20,
                  }}>
                  starstudio@gmail.com
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: 17,
                  marginTop: hp(27),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,
                  }}>
                  Website
                </Text>

                <Text
                  style={{
                    color: '#0F52BA',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins500,
                    lineHeight: 20,
                  }}>
                  www.starstudio.com
                </Text>
              </View>

              <View
                style={{
                  marginTop: hp(35),
                }}>
                <Image
                  source={Images.map_image}
                  style={{width: '100%', height: hp(206)}}
                />
              </View>
            </ScrollView>
          )}

          {activeTab === 'Reviews' && (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingBottom: hp(60),
                flexGrow: 1,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginHorizontal: 17,
                  marginTop: hp(10),
                  // backgroundColor:"pink"
                }}>
                {/* Left Section */}
                <View>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins500,
                    }}>
                    Total Review
                  </Text>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(24),
                      fontFamily: fontFamily.poppins700,
                    }}>
                    4.1 K
                  </Text>
                </View>

                {/* Divider */}
                <View
                  style={{
                    width: 1,
                    height: '100%',
                    backgroundColor: '#DADADA',
                    marginHorizontal: wp(54),
                  }}
                />

                {/* Right Section */}
                <View>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins500,
                    }}>
                    Average Ratings
                  </Text>

                  {/* Rating with star */}
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                    }}>
                    <Text
                      style={{
                        color: '#000000',
                        fontSize: fontSize(24),
                        fontFamily: fontFamily.poppins700,
                        textAlignVertical: 'center',
                        includeFontPadding: false,
                      }}>
                      4.0
                    </Text>
                    <YellowIcon marginLeft={10} />
                  </View>
                </View>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(30),
                  flexDirection: 'row',
                  alignItems: 'center',
                  // backgroundColor:"red"
                }}>
                <StarWhiteIcon white />
                {/* <StarWhiteIcon/> */}

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(11),
                  }}>
                  5
                </Text>

                <View
                  style={{
                    width: wp(209),
                    height: 3,
                    backgroundColor: '#E0E0E0',
                    borderRadius: 6,
                    marginLeft: wp(18),
                    marginRight: wp(62),
                  }}>
                  <View
                    style={{
                      width: wp(209),
                      height: 3,
                      backgroundColor: '#0045A5',
                      borderRadius: 6,
                    }}
                  />
                </View>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                  }}>
                  12.K
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  // backgroundColor:"red",
                  marginTop: hp(15),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <StarWhiteIcon white />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(12),
                  }}>
                  4
                </Text>

                <View
                  style={{
                    width: wp(209),
                    height: 3,
                    // backgroundColor: "#E0E0E0",
                    borderRadius: 6,
                    marginLeft: wp(18),
                    marginRight: wp(62),
                  }}>
                  <View
                    style={{
                      width: wp(136),
                      height: 3,
                      backgroundColor: '#0069C0',
                      borderRadius: 6,
                    }}
                  />
                </View>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                  }}>
                  9.5K
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  // backgroundColor:'red',
                  marginTop: hp(15),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <StarWhiteIcon white />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(12),
                  }}>
                  3
                </Text>

                <View
                  style={{
                    width: wp(209),
                    height: 3,
                    // backgroundColor: "#E0E0E0",
                    borderRadius: 6,
                    marginLeft: wp(18),
                    marginRight: wp(62),
                  }}>
                  <View
                    style={{
                      width: wp(107),
                      height: 3,
                      backgroundColor: '#00A9B5',
                      borderRadius: 6,
                    }}
                  />
                </View>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                  }}>
                  4K
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  // backgroundColor:"red",
                  marginTop: hp(15),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <StarWhiteIcon white />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(12),
                  }}>
                  2
                </Text>

                <View
                  style={{
                    width: wp(209),
                    height: 3,
                    // backgroundColor: "#E0E0E0",
                    borderRadius: 6,
                    marginLeft: wp(18),
                    marginRight: wp(62),
                  }}>
                  <View
                    style={{
                      width: wp(97),
                      height: 3,
                      backgroundColor: '#01C698',
                      borderRadius: 6,
                    }}
                  />
                </View>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                  }}>
                  2.1K
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(15),
                  // backgroundColor:"red",
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <StarWhiteIcon white />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(12),
                  }}>
                  1
                </Text>

                <View
                  style={{
                    width: wp(209),
                    height: 3,
                    // backgroundColor: "#E0E0E0",
                    borderRadius: 6,
                    marginLeft: wp(18),
                    marginRight: wp(62),
                  }}>
                  <View
                    style={{
                      width: wp(125),
                      height: 3,
                      backgroundColor: '#01C698',
                      borderRadius: 6,
                    }}
                  />
                </View>

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins500,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                  }}>
                  12.K
                </Text>
              </View>

              <View
                style={{
                  width: '100%',
                  borderColor: '#F1F1F1',
                  borderWidth: 1,
                  marginTop: hp(30),
                }}
              />

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(20),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Image
                  source={Images.review_image}
                  style={{width: wp(38), height: hp(38), resizeMode: 'contain'}}
                />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins600,
                    marginLeft: 14,
                  }}>
                  Riya Shah
                </Text>

                <Text
                  style={{
                    color: '#C1C1C1',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins400,
                    marginBottom: 8,
                    marginLeft: 8,
                  }}>
                  1d ago
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(15),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <BlueStarIcon />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(13),
                  }}>
                  4.5
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(13),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,
                    lineHeight: 26,
                  }}>
                  Outstanding photography service! Captured every{'\n'}
                  moment beautifully, and the USB storage option was a{'\n'}
                  convenient bonus. Highly recommend for exception{'\n'}
                  professionalism and quality shots.{'\n'}
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between', // left side text, right side icon
                }}>
                {/* Left group */}
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    121
                  </Text>

                  <Text
                    style={{
                      color: '#A5A5A5',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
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
              <View
                style={{
                  width: '100%',
                  borderColor: '#F1F1F1',
                  borderWidth: 1,
                  marginTop: hp(22),
                }}
              />

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(20),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <Image
                  source={Images.review_image}
                  style={{width: wp(38), height: hp(38), resizeMode: 'contain'}}
                />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(14),
                    fontFamily: fontFamily.poppins600,
                    marginLeft: 14,
                  }}>
                  Riya Shah
                </Text>

                <Text
                  style={{
                    color: '#C1C1C1',
                    fontSize: fontSize(10),
                    fontFamily: fontFamily.poppins400,
                    marginBottom: 8,
                    marginLeft: 10,
                  }}>
                  1d ago
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(20),
                  flexDirection: 'row',
                  alignItems: 'center',
                }}>
                <BlueStarIcon />

                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(16),
                    fontFamily: fontFamily.poppins600,
                    textAlignVertical: 'center',
                    includeFontPadding: false,
                    marginLeft: wp(13),
                  }}>
                  4.5
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  marginTop: hp(13),
                }}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(12),
                    fontFamily: fontFamily.poppins400,
                    lineHeight: 26,
                  }}>
                  Outstanding photography service! Captured every{'\n'}
                  moment beautifully, and the USB storage option was a{'\n'}
                  convenient bonus. Highly recommend for exception{'\n'}
                  professionalism and quality shots.{'\n'}
                </Text>
              </View>

              <View
                style={{
                  marginHorizontal: wp(17),
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between', // left side text, right side icon
                }}>
                {/* Left group */}
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
                    }}>
                    121
                  </Text>

                  <Text
                    style={{
                      color: '#A5A5A5',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins400,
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
              <View
                style={{
                  width: '100%',
                  borderColor: '#F1F1F1',
                  borderWidth: 1,
                  marginTop: hp(22),
                }}
              />

              <TouchableOpacity onPress={() => console.log('press')}>
                <View
                  style={{
                    marginTop: hp(19),
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      color: '#000000',
                      fontSize: fontSize(14),
                      fontFamily: fontFamily.poppins600,
                    }}>
                    Load More
                  </Text>
                </View>
              </TouchableOpacity>
            </ScrollView>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default StarStudioScreen;
