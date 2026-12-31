// BusinessProfileScreen.js
import React, {useState} from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  FlatList,
} from 'react-native';
import {useNavigation, useRoute} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../utils/colors';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import LinearGradient from 'react-native-linear-gradient';
import {
  BlueStarIcon,
  Images,
  SavedIcon,
  SavedListIcon,
  SaveListingIcon,
  SettingIcon,
} from '../../assets';
import MaskedView from '@react-native-masked-view/masked-view';

export default function CustomerProfileScreen() {
  const navigation = useNavigation();
  const [activeTab, setActiveTab] = useState('My Orders'); // default active
  const tabs = ['My Orders', 'Saved', 'My Reviews'];

  const [visibleCount, setVisibleCount] = useState(2);
  const route = useRoute();
  const {role} = route.params || {};

  const OrderItem = ({item}) => {
    return (
      <>
        {/* Date & Time Row */}
        <View
          style={{
            marginTop: hp(17),
            marginHorizontal: wp(20),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text
              style={{
                color: '#000',
                fontSize: fontSize(11),
                fontFamily: fontFamily.poppins500,
              }}>
              {item.date},
            </Text>
            <Text
              style={{
                color: '#9B9B9B',
                fontSize: fontSize(11),
                fontFamily: fontFamily.poppins500,
              }}>
              {item.time}
            </Text>
          </View>
          <Image
            source={Images.icon_tab}
            style={{width: 5.93, height: 10, resizeMode: 'contain'}}
          />
        </View>

        {/* Order Info */}
        <View
          style={{
            marginTop: hp(17),
            marginHorizontal: wp(20),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <Image
            source={Images.order_image}
            style={{width: 44, height: 44, resizeMode: 'contain'}}
          />
          <View style={{marginLeft: wp(15), alignItems: 'center'}}>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins500,
              }}>
              {item.packageName}
            </Text>
          </View>
        </View>

        {/* Customer + Amount */}
        <View
          style={{
            // marginHorizontal: wp(79),
            marginLeft: wp(79),
            marginRight: wp(47),
            marginTop: hp(12),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            // backgroundColor:'red'
          }}>
          <View>
            <Text
              style={{
                color: '#959595',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Customer
            </Text>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins500,
              }}>
              {item.customer}
            </Text>
          </View>

          <View>
            <Text
              style={{
                color: '#959595',
                fontSize: fontSize(12),
                fontFamily: fontFamily.poppins400,
              }}>
              Amount
            </Text>
            <Text
              style={{
                color: '#000000',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins500,
              }}>
              Rs. {item.amount}
            </Text>
          </View>
        </View>

        {/* Divider */}
        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#EEEEEE',
            marginTop: hp(23),
          }}
        />
      </>
    );
  };
  // dummy data
  const allOrders = [
    {
      id: '1',
      date: '01 Jan',
      time: '10:00PM',
      packageName: '2 Days Videography Package',
      customer: 'Rohan Shah',
      amount: '1000.00',
    },
    {
      id: '2',
      date: '02 Jan',
      time: '09:30PM',
      packageName: 'Wedding Shoot',
      customer: 'Karan Mehta',
      amount: '2000.00',
    },
    {
      id: '3',
      date: '03 Jan',
      time: '11:00AM',
      packageName: 'Birthday Party',
      customer: 'Simran Patel',
      amount: '1500.00',
    },
    {
      id: '4',
      date: '04 Jan',
      time: '11:20AM',
      packageName: 'Wedding Shoot',
      customer: 'ram Patel',
      amount: '1000.00',
    },
  ];

  const featuredData = [
    {
      id: '1',
      image: Images.photography_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.star_image,
      blueIcon: Images.blue_icon,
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
      blueIcon: Images.blue_icon,
    },
    {
      id: '3',
      image: Images.photo_deals2_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.star_image,
      blueIcon: Images.blue_icon,
    },
    {
      id: '4',
      image: Images.photo_deals3_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.star_image,
      blueIcon: Images.blue_icon,
    },
    {
      id: '5',
      image: Images.photo_deals2_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.star_image,
      blueIcon: Images.blue_icon,
    },
    {
      id: '6',
      image: Images.photo_deals3_image,
      profile: Images.abs_studio_image,
      name: 'ABS Studio',
      title: 'Best Outdoor Photography\nPackage',
      price: '₹1000.00',
      rating: '4.3',
      star: Images.star_image,
      blueIcon: Images.blue_icon,
    },
  ];
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(100),
        }}>
        <View>
          <LinearGradient
            colors={['#0F52BA', '#8225AF']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}
            style={{
              width: '100%',
              height: hp(138),
              alignItems: 'flex-end',
              paddingRight: wp(15),
              paddingTop: hp(14),
            }}>
            <TouchableOpacity
              onPress={() => navigation.navigate('CustomerSettingScreen')}>
              <SettingIcon />
            </TouchableOpacity>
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
              top: hp(138) - hp(50), // place half overlapping
            }}
          />
        </View>

        <View
          style={{
            marginTop: hp(51),
            alignItems: 'center',
          }}>
          <Text
            style={{
              fontFamily: fontFamily.poppins600,
              color: '#000000',
              fontSize: fontSize(20),
            }}>
            Jit Shrimali
          </Text>
        </View>
        <View
          style={{
            alignItems: 'center',
            flexDirection: 'row',
            alignSelf: 'center',
            marginTop: hp(10),
          }}>
          <View
            style={{
              width: wp(79),
              height: hp(20),
              borderRadius: 10,
              backgroundColor: '#EDFBFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: wp(8),
            }}>
            <Text
              style={{
                fontSize: fontSize(9),
                color: '#000000',
                fontFamily: fontFamily.poppins400,
              }}>
              Verified Email
            </Text>
          </View>

          <View
            style={{
              width: wp(79),
              height: hp(20),
              borderRadius: 10,
              backgroundColor: '#EDFBFF',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: wp(8),
            }}>
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(9),
                color: '#000000',
              }}>
              Verified Mobile
            </Text>
          </View>
        </View>

        <View
          style={{
            flexDirection: 'row',
            // justifyContent:"space-evenly",
            marginHorizontal: wp(100),
            justifyContent: 'space-between',
            marginTop: hp(18),
          }}>
          <View>
            <Text
              style={{
                fontSize: fontSize(13),
                fontFamily: fontFamily.poppins600,
                color: '#000000',
                textAlign: 'center',
              }}>
              21
            </Text>
            <Text
              style={{
                fontSize: fontSize(10),
                color: '#000000',
                fontFamily: fontFamily.poppins400,
              }}>
              Following
            </Text>
          </View>

          <View>
            <Text
              style={{
                fontFamily: fontFamily.poppins600,
                fontSize: fontSize(13),
                color: '#000000',
                textAlign: 'center',
              }}>
              03
            </Text>
            <Text
              style={{
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(10),
                color: '#000000',
              }}>
              Total Orders
            </Text>
          </View>
        </View>

        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#F8F8F8',
            marginTop: hp(24),
          }}
        />

        {/* Tabs */}
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginTop: hp(15),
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
                            fontFamily: fontFamily.poppins400,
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
                      fontFamily: fontFamily.poppins400,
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

        {/* <View style={{ marginTop: hp(20), }}> */}
        {activeTab === 'My Orders' && (
          <View>
            {/* Outer Card Container */}
            <View
              style={{
                width: wp(340),
                borderWidth: 1,
                borderColor: '#EEEEEE',
                borderRadius: 15,
                alignSelf: 'center',
                marginTop: hp(24),
                backgroundColor: '#fff',
              }}>
              {/* FlatList inside card */}
              <FlatList
                data={allOrders.slice(0, visibleCount)}
                keyExtractor={item => item.id}
                renderItem={({item}) => <OrderItem item={item} />}
                scrollEnabled={false} // because card fixed height, scroll not needed
                ListFooterComponent={() => (
                  <TouchableOpacity
                    onPress={() => {
                      if (visibleCount < allOrders.length) {
                        setVisibleCount(visibleCount + 1); // show one more data
                      }
                    }}
                    style={{
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingVertical: hp(15),
                    }}>
                    {visibleCount < allOrders.length && (
                      <Text
                        style={{
                          color: '#000000',
                          fontSize: fontSize(14),
                          fontFamily: fontFamily.poppins400,
                        }}>
                        Show All Orders
                      </Text>
                    )}
                  </TouchableOpacity>
                )}
              />
            </View>
          </View>
        )}
        {activeTab === 'Saved' && (
          <View style={{marginHorizontal: wp(22)}}>
            <FlatList
              data={featuredData}
              keyExtractor={item => item.id}
              numColumns={2} // 2 cards per row
              columnWrapperStyle={{justifyContent: 'space-between'}}
              contentContainerStyle={{
                paddingBottom: hp(40),
                paddingTop: hp(24),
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
                  //      console.log("CodingDeals");
                  //        break;
                  //      case "3":
                  //      console.log("PaintingDeals");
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
                    height: hp(267),
                    borderRadius: 14,
                    marginBottom: hp(17),
                    borderWidth: 1,
                    borderColor: '#E5E5E5',
                    overflow: 'hidden',
                  }}>
                  {/* Card Image */}
                  <Image
                    source={item.image}
                    style={{
                      width: '100%',
                      height: hp(155.87),
                      resizeMode: 'cover',
                    }}
                  />

                  {/* Profile + Name */}
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      marginTop: hp(12),
                      marginLeft: wp(10),
                    }}>
                    <Image
                      source={item.profile}
                      style={{
                        width: wp(18),
                        height: hp(18),
                        resizeMode: 'contain',
                      }}
                    />

                    <Text
                      style={{
                        color: '#000',
                        fontSize: fontSize(8),
                        fontFamily: fontFamily.poppins600,
                        marginLeft: wp(7),
                        textAlignVertical: 'center',
                        includeFontPadding: false,
                      }}>
                      {item.name}
                    </Text>

                    {item.blueIcon && (
                      <Image
                        source={item.blueIcon}
                        style={{
                          width: hp(8),
                          height: hp(8),
                          marginLeft: wp(5),
                          resizeMode: 'cover',
                        }}
                      />
                    )}
                  </View>

                  {/* Title */}
                  <Text
                    style={{
                      color: '#000',
                      fontSize: fontSize(10),
                      fontFamily: fontFamily.poppins500,
                      marginTop: hp(12),
                      marginLeft: wp(8),
                    }}>
                    {item.title}
                  </Text>

                  {/* Price + Rating */}
                  <View
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      marginTop: 10,
                    }}>
                    <Text
                      style={{
                        fontSize: fontSize(12),
                        fontFamily: fontFamily.poppins700,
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
                          marginRight: 7,
                        }}
                      />
                      <Text
                        style={{
                          fontSize: fontSize(10),
                          fontFamily: fontFamily.poppins500,
                          color: '#000',
                          includeFontPadding: false,
                          textAlignVertical: 'center',
                        }}>
                        {item.rating}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              )}
            />
          </View>
        )}

        {activeTab === 'My Reviews' && (
          <View>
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
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <BlueStarIcon
                  width={wp(15)} // optional
                  height={wp(15)} // optional
                />
              </View>

              <Text
                style={{
                  color: '#000000',
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  marginLeft: wp(13),
                  textAlignVertical: 'center', // helps text baseline center align
                  includeFontPadding: false, // removes Android text top/bottom padding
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
                flexDirection: 'row',
                alignItems: 'center',
              }}>
              <View
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                }}>
                <BlueStarIcon
                  width={wp(15)} // optional
                  height={wp(15)} // optional
                />
              </View>

              <Text
                style={{
                  color: '#000000',
                  fontSize: fontSize(16),
                  fontFamily: fontFamily.poppins600,
                  marginLeft: wp(13),
                  textAlignVertical: 'center', // helps text baseline center align
                  includeFontPadding: false, // removes Android text top/bottom padding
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
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
