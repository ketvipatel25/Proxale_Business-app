import React from 'react';
import {View, Text, Image, TouchableOpacity} from 'react-native';
import {
  CompleteOrderIcon,
  Images,
  NotStartedOrder,
  TotalOrderIcon,
  TotalRevenue,
} from '../../assets';
import {hp, wp, fontSize, fontFamily} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
const OverviewScreen = () => {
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
            style={{
              width: 14,
              height: 14,
              resizeMode: 'contain',
            }}
          />
        </TouchableOpacity>

        <View style={{flex: 1, alignItems: 'center'}}>
          <Text
            style={{
              fontSize: fontSize(14),
              color: '#000',
              fontFamily: fontFamily.poppins400,
            }}>
            Overview
          </Text>
        </View>
      </View>

      <View
        style={{
          width: '100%',
          borderWidth: 1,
          borderColor: '#F2F2F2',
          marginTop: hp(20),
        }}
      />
      {/* 
      <View
        style={{
          marginHorizontal: wp(22),
          marginTop: hp(31),
        }}>
        <Text
          style={{
            fontSize: fontSize(16),
            fontFamily: fontFamily.poppins400,
            color: '#000000',
          }}>
          Total Revenue
        </Text>

        <Text
          style={{
            fontSize: fontSize(23),
            fontFamily: fontFamily.poppins700,
            color: '#000000',
            marginTop: hp(7),
          }}>
          90.40K
        </Text>

        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#D4D4D4',
            marginTop: hp(18),
          }}
        />
      </View> */}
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
            Total Revenue
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            90.40K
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
        <TotalOrderIcon style={{marginTop: -15}} />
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
            Total Orders
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            100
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
        <CompleteOrderIcon style={{marginTop: -15}} />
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
            Completed Order
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            90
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
        <NotStartedOrder style={{marginTop: -15}} />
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
            Not Started Order
          </Text>
          <Text
            style={{
              color: '#000',
              fontFamily: fontFamily.poppins700,
              fontSize: fontSize(23),
            }}>
            10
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
export default OverviewScreen;
