import React from 'react';
import {Image, Text, TouchableOpacity, View, Modal} from 'react-native';
import {
  FollowProfileIcon,
  Images,
  ShareProfileIcon,
  ThreeDotIcon,
} from '../../assets';
import {fontFamily, fontSize, hp, wp} from '../../utils/helpers';
import GradientButton from '../../components/GradientButton';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {ScrollView} from 'react-native';

const OrderDetailsScreen = () => {
  const navigation = useNavigation();
  const [showModal, setShowModal] = React.useState(false);

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          marginTop: hp(18),
          marginHorizontal: wp(17),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={Images.back_icon}
            style={{width: 14, height: 14, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins500,
            }}>
            Rohan Shah’s Order
          </Text>
        </View>
        <TouchableOpacity onPress={() => setShowModal(true)}>
          <ThreeDotIcon />
        </TouchableOpacity>

        {/*
  Three-dot modal
*/}
        <Modal
          visible={showModal}
          transparent={true} // allows semi-transparent background
          animationType="fade"
          onRequestClose={() => setShowModal(false)}>
          {/* Background overlay */}
          <TouchableOpacity
            style={{
              flex: 1,
              backgroundColor: 'rgba(0,0,0,0.3)',
              // justifyContent: "flex-start",
              // alignItems: "flex-end",
              // paddingTop: hp(60),   // same as your previous 'top'
              // paddingRight: wp(0), // same as your previous 'right'
            }}
            activeOpacity={1}
            onPress={() => setShowModal(false)}>
            {/* Modal container */}
            <View
              style={{
                width: '100%',
                height: 167,
                backgroundColor: '#fff',
                shadowColor: '#000',
                // shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.2,
                // shadowRadius: 4,
                // elevation: 5,
              }}>
              <View
                style={{
                  flexDirection: 'row',
                  marginTop: hp(24),
                  marginHorizontal: wp(27),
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
                    Share Invoice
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
                  marginTop: hp(23),
                  marginHorizontal: wp(27),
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
                    Chat to Customer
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
            </View>
          </TouchableOpacity>
        </Modal>
      </View>
      <ScrollView
        style
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: hp(150), // IMPORTANT
        }}>
        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#EEEEEE',
            marginTop: hp(15),
          }}
        />

        <View
          style={{
            marginTop: hp(19),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            // backgroundColor:"red"
          }}>
          <Image
            source={Images.order_image}
            style={{width: 44, height: 44, resizeMode: 'contain'}}
          />

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
              marginLeft: wp(15),
            }}>
            2 Days Videography Package
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(26),
            marginHorizontal: wp(18),
          }}>
          <Text
            style={{
              color: '#8225AF',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins600,
            }}>
            Payment Summary
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(16),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            // backgroundColor:"red"
          }}>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#787878',
            }}>
            Total Paid Amount
          </Text>

          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#000000',
            }}>
            Rs. 1000.00
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(10),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontSize: fontSize(14),
              color: '#787878',
              fontFamily: fontFamily.poppins400,
            }}>
            You Earned
          </Text>

          <Text
            style={{
              fontSize: fontSize(14),
              color: '#000000',
              fontFamily: fontFamily.poppins400,
            }}>
            Rs. 950.00
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(10),
            marginHorizontal: wp(18),
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#787878',
            }}>
            Proxale Commission
          </Text>

          <Text
            style={{
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
              color: '#000000',
            }}>
            Rs. 50.00
          </Text>
        </View>

        <View
          style={{
            // width:'100%',
            borderWidth: 1,
            borderColor: '#EEEEEE',
            marginHorizontal: wp(18),
            marginTop: hp(19),
          }}
        />

        <View
          style={{
            marginTop: hp(22),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#8225AF',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins600,
            }}>
            Booking Details
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
          }}>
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
              lineHeight: 20,
            }}>
            Rohan Shah
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#959595',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
            }}>
            Service Date & Time
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
              lineHeight: 20,
            }}>
            12 Jan 2025, 10:00 to 11: 00 AM
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
          }}>
          <Text
            style={{
              color: '#959595',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
            }}>
            Booking Date & time
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
              lineHeight: 20,
            }}>
            B01, Ganshyam Society, Sector 3A, Gandhinagar 302810, Gujarat
          </Text>
        </View>

        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
            // flexDirection: 'row',
            // alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#959595',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
            }}>
            Contact Number
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
              lineHeight: 20,
            }}>
            {/* {' '} */}
            +91 93920 33323
          </Text>
        </View>
        <View
          style={{
            marginTop: hp(21),
            marginHorizontal: wp(17),
            // flexDirection: 'row',
            // alignItems: 'center',
          }}>
          <Text
            style={{
              color: '#959595',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
            }}>
            Customer Email
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins500,
              lineHeight: 20,
            }}>
            {/* {' '} */}
            jit.shrimali@gmail.com
          </Text>
        </View>
      </ScrollView>
      <View
        style={{
          position: 'absolute',
          bottom: hp(35),
          // backgroundColor:"pink",
          left: wp(18),
          right: wp(18),
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
        <GradientButton
          title={'Start Service'}
          buttonStyle={{width: wp(159)}}
          textStyle={{fontSize: fontSize(14)}}
        />
        <GradientButton
          type="outline"
          title={'Send Message'}
          buttonStyle={{width: wp(159)}}
          textStyle={{fontSize: fontSize(14)}}
        />
      </View>
    </SafeAreaView>
  );
};
export default OrderDetailsScreen;
