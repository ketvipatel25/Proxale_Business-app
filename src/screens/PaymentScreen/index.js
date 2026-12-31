import React from 'react';
import {Image, Text, View, TouchableOpacity} from 'react-native';
import {Images, TotalEarned, TotalRevenue} from '../../assets';
import {fontFamily, hp, wp} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontSize} from '../../utils/helpers';
const PaymentScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          marginTop: hp(15),
          marginHorizontal: wp(17),
          flexDirection: 'row',
          alignItems: 'center',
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
              fontSize: fontSize(14),
              fontFamily: fontFamily.poppins400,
            }}>
            Payments
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          borderWidth: 1,
          borderColor: '#F2F2F2',
          marginTop: hp(15),
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'pink',
          alignItems: 'center',
          marginLeft: wp(23),
          marginTop: hp(25),
        }}>
        <TotalRevenue style={{marginTop: -15}} />
        <View
          style={{
            marginLeft: wp(25),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Total Ordered Value
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            90K
          </Text>
        </View>
      </View>
      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(23),
          borderWidth: 1,
          borderColor: '#D4D4D4',
          marginTop: hp(26),
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'pink',
          alignItems: 'center',
          marginLeft: wp(23),
          marginTop: hp(25),
        }}>
        <TotalEarned style={{marginTop: -15}} />
        <View
          style={{
            marginLeft: wp(25),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Total Earned
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            85K
          </Text>
        </View>
      </View>
      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(23),
          borderWidth: 1,
          borderColor: '#D4D4D4',
          marginTop: hp(26),
        }}
      />

      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'pink',
          alignItems: 'center',
          marginLeft: wp(23),
          marginTop: hp(25),
        }}>
        <TotalRevenue style={{marginTop: -15}} />
        <View
          style={{
            marginLeft: wp(25),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Total Commission Paid
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            5K
          </Text>
        </View>
      </View>
      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(23),
          borderWidth: 1,
          borderColor: '#D4D4D4',
          marginTop: hp(26),
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'pink',
          alignItems: 'center',
          marginLeft: wp(23),
          marginTop: hp(25),
        }}>
        <TotalRevenue style={{marginTop: -15}} />
        <View
          style={{
            marginLeft: wp(25),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Approved Payment
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            70K
          </Text>
        </View>
      </View>
      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(23),
          borderWidth: 1,
          borderColor: '#D4D4D4',
          marginTop: hp(26),
        }}
      />
      <View
        style={{
          flexDirection: 'row',
          // backgroundColor: 'pink',
          alignItems: 'center',
          marginLeft: wp(23),
          marginTop: hp(25),
        }}>
        <TotalRevenue style={{marginTop: -15}} />
        <View
          style={{
            marginLeft: wp(25),
          }}>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins400,
              fontSize: fontSize(14),
            }}>
            Awaiting Payment
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            15K
          </Text>
        </View>
      </View>
      <View
        style={{
          // width: '100%',
          marginHorizontal: wp(23),
          borderWidth: 1,
          borderColor: '#D4D4D4',
          marginTop: hp(26),
        }}
      />
    </SafeAreaView>
  );
};
export default PaymentScreen;
