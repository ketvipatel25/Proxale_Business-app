import React from 'react';
import {View, Text, TouchableOpacity} from 'react-native';
import {hp, wp} from '../../../utils/helpers';
import {BusinessIcon, CustomerIcon, ProxaleLogo} from '../../../assets';
import {useNavigation} from '@react-navigation/native';
import GradientButton from '../../../components/GradientButton';
import SearchScreen from '../../SearchScreen';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily, fontSize} from '../../../utils/helpers';
import {colors} from '../../../utils/colors';
import LinearGradient from 'react-native-linear-gradient';

const LoginScreen = () => {
  const navigation = useNavigation();
  const handleLogin = () => {
    navigation.replace('MainTabs');
  };
  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: colors.white,
      }}>
      <View
        style={{
          marginTop: hp(10),
          // alignItems:"center",
          justifyContent: 'center',
          left: 17,
          // backgroundColor:'red',
          // width:"100%",
          // height:51
        }}>
        <ProxaleLogo />
      </View>

      <View
        style={{
          // borderWidth:1,
          // borderColor:"black",
          // top:hp(100),
          // width:117,
          height: 36,
          // backgroundColor:"red",
          marginTop: hp(108),
          alignSelf: 'center',
        }}>
        <Text
          style={{
            color: '#000000',
            fontFamily: fontFamily.poppins600,
            fontSize: fontSize(24),
          }}>
          Sign In as
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('Business')}
        activeOpacity={0.8}
        style={{
          // height: hp(70),
          // width:hp(295),
          // backgroundColor: '#F7F7F7',
          // borderRadius: 50,
          marginHorizontal: wp(40),
          marginTop: hp(132),

          // alignItems: 'center',
          // justifyContent: 'center',
        }}>
        <LinearGradient
          colors={['#8225AF', '#0F57C6']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={{
            height: hp(70),
            borderRadius: 50,
            // alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: wp(34),
            }}>
            <BusinessIcon />
            <Text
              style={{
                color: '#000000',
                // fontWeight:"400",
                fontSize: fontSize(18),
                marginLeft: wp(28),
                fontFamily: fontFamily.poppins400,
              }}>
              Business Owner
            </Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => navigation.navigate('CustomerScreen')}
        activeOpacity={0.8}
        style={{
          // height: hp(70),
          // backgroundColor: '#F7F7F7',
          // borderRadius: 50,
          marginHorizontal: wp(40),
          marginTop: hp(18),
          // alignItems: 'center',
          // justifyContent: 'center',
        }}>
        <LinearGradient
          colors={['#8225AF', '#0F57C6']}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 0}}
          style={{
            height: hp(70),
            borderRadius: 50,
            // alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: wp(34),
            }}>
            <CustomerIcon />
            <Text
              style={{
                color: '#000000',
                fontFamily: fontFamily.poppins400,
                // fontWeight:"400",
                marginLeft: wp(51),
                fontSize: fontSize(18),
              }}>
              Customer
            </Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      <View
        style={{
          position: 'absolute',
          bottom: hp(53),
          width: '100%',
          paddingHorizontal: wp(37),
        }}>
        <GradientButton
          type="outfill"
          title={'Create New Account on Web'}
          buttonStyle={{width: '100%'}} // button full width inside parent
        />
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
