import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert} from 'react-native';
import {
  BusinesPurpleIcon,
  BusinessIcon,
  CustomerIcon,
  CustomerPurpleIcon,
  ProxaleLogo,
} from '../../../assets';
import {hp, wp, fontFamily, fontSize} from '../../../utils/helpers';
import LinearGradient from 'react-native-linear-gradient';
import GradientButton from '../../../components/GradientButton';
import {useNavigation} from '@react-navigation/native';
import ScreenWrapper from '../../../components/ScreenWrapper';
import {SafeAreaView} from 'react-native-safe-area-context';

const SelectAccountScreen = () => {
  const navigation = useNavigation();
  const [selected, setSelected] = useState(null);

  const handleContinue = () => {
    if (!selected) {
      Alert.alert('Select Account', 'Please select an account type first!');
      return;
    }

    // 👇 Navigate to different screens based on selection
    // if (selected === "business") {
    //   navigation.replace("BusinessProfileScreen", { role: "business" });
    // } else if (selected === "customer") {
    //   navigation.replace("CustomerProfileScreen", { role: "customer" });
    // }
    navigation.navigate('MainTabs', {role: selected});
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: '#FFFFFF',
      }}>
      {/* Logo */}
      <View
        style={{
          marginTop: hp(10),
          justifyContent: 'center',
          left: 17,
        }}>
        <ProxaleLogo />
      </View>

      {/* Title */}
      <View
        style={{
          marginTop: hp(108),
          alignSelf: 'center',
          // marginBottom: 50,
        }}>
        <Text
          style={{
            color: '#000000',
            fontSize: fontSize(24),
            textAlign: 'center',
            fontFamily: fontFamily.poppins600,
          }}>
          Select Account Type
        </Text>
      </View>
      {/* 
      <View style={{marginHorizontal: wp(40)}}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setSelected('business')}>
          {selected === 'business' ? (
            <LinearGradient
              colors={['#0F52BA', '#8225AF']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{
                height: hp(123),
                width: '100%',
                borderRadius: wp(24),
                justifyContent: 'center',
                alignSelf: 'center',
                marginTop: hp(20),
                paddingHorizontal: 20,
                paddingVertical: 20,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontSize: fontSize(18),
                  fontFamily: fontFamily.poppins400,
                  marginBottom: 8,
                }}>
                Register Your Business
              </Text>
              <Text
                style={{
                  color: 'white',
                  fontSize: fontSize(10),
                  fontFamily: fontFamily.poppins400,
                  lineHeight: 18,
                }}>
                Join our platform to grow your business {'\n'}and reach more
                customers
              </Text>
            </LinearGradient>
          ) : (
            <View
              style={{
                height: hp(123),
                width: '100%',
                borderRadius: wp(24),
                borderColor: '#000',
                borderWidth: 1,
                justifyContent: 'center',
                marginTop: hp(20),
                paddingHorizontal: 20,
              }}>
              <Text
                style={{
                  color: '#000000',
                  fontSize: fontSize(18),
                  fontFamily: fontFamily.poppins400,
                  marginBottom: 8,
                }}>
                Register Your Business
              </Text>
              <Text
                style={{
                  color: '#000000',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(10),
                  lineHeight: 18,
                }}>
                Join our platform to grow your business {'\n'}and reach more
                customers
              </Text>
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setSelected('customer')}>
          {selected === 'customer' ? (
            <LinearGradient
              colors={['#0F52BA', '#8225AF']}
              start={{x: 0, y: 0}}
              end={{x: 1, y: 0}}
              style={{
                height: hp(123),
                width: '100%',
                borderRadius: wp(24),
                justifyContent: 'center',
                alignSelf: 'center',
                marginTop: hp(20),
                paddingHorizontal: 20,
                paddingVertical: 20,
              }}>
              <Text
                style={{
                  color: 'white',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(18),
                  marginBottom: 8,
                }}>
                Customer
              </Text>
              <Text
                style={{
                  color: 'white',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(10),
                  lineHeight: 18,
                }}>
                Create a free account to search, connect {'\n'}and book trusted
                businessmen in your area
              </Text>
            </LinearGradient>
          ) : (
            <View
              style={{
                height: hp(123),
                width: '100%',
                borderRadius: wp(24),
                borderColor: '#000',
                borderWidth: 1,
                justifyContent: 'center',
                marginTop: hp(20),
                paddingHorizontal: 20,
              }}>
              <Text
                style={{
                  color: '#000000',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(18),
                  marginBottom: 8,
                }}>
                Customer
              </Text>
              <Text
                style={{
                  color: '#000000',
                  fontFamily: fontFamily.poppins400,
                  fontSize: fontSize(10),
                  lineHeight: 18,
                }}>
                Create a free account to search, connect {'\n'}and book trusted
                businessmen in your area
              </Text>
            </View>
          )}
        </TouchableOpacity>
      </View> */}

      {/* <View
        style={{
          // width: '100%',
          height: hp(151),
          backgroundColor: '#FAF1FF',
          borderRadius: wp(22),
          marginHorizontal: wp(40),
          marginTop: hp(76),
        }}>
        <View
          style={{
            marginTop: hp(21),
            marginLeft: wp(27),
          }}>
          <BusinesPurpleIcon />
          <View
            style={{
              marginTop: hp(14),
            }}>
            <Text
              style={{
                color: '#000000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(16),
              }}>
              Register Your Business
            </Text>
          </View>
          <View
            style={{
              marginTop: hp(14),
            }}>
            <Text
              style={{
                color: '#000000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(10),
              }}>
              Join our platform to grow your business and reach more customers.
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          // width: '100%',
          height: hp(151),
          backgroundColor: '#FAF1FF',
          borderRadius: wp(22),
          marginHorizontal: wp(40),
          marginTop: hp(17),
        }}>
        <View
          style={{
            marginTop: hp(21),
            marginLeft: wp(27),
          }}>
          <CustomerPurpleIcon />
          <View
            style={{
              marginTop: hp(14),
            }}>
            <Text
              style={{
                color: '#000000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(16),
              }}>
              Customer
            </Text>
          </View>
          <View
            style={{
              marginTop: hp(14),
            }}>
            <Text
              style={{
                color: '#000000',
                fontFamily: fontFamily.poppins400,
                fontSize: fontSize(10),
              }}>
              Create a free account to search, connect and book trusted
              businessmen in your area.
            </Text>
          </View>
        </View>
      </View> */}
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setSelected('business')}
        style={{marginHorizontal: wp(40), marginTop: hp(76)}}>
        {selected === 'business' ? (
          <LinearGradient
            colors={['#0F52BA', '#8225AF']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={{
              height: hp(151),
              borderRadius: wp(22),
            }}>
            <View style={{marginTop: hp(21), marginHorizontal: wp(27)}}>
              <BusinessIcon />

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(16),
                  }}>
                  Register Your Business
                </Text>
              </View>

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(10),
                  }}>
                  Join our platform to grow your business and reach more
                  customers.
                </Text>
              </View>
            </View>
          </LinearGradient>
        ) : (
          <View
            style={{
              height: hp(151),
              backgroundColor: '#FAF1FF',
              borderRadius: wp(22),
            }}>
            <View style={{marginTop: hp(21), marginHorizontal: wp(27)}}>
              <BusinesPurpleIcon />

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#000000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(16),
                  }}>
                  Register Your Business
                </Text>
              </View>

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#000000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(10),
                  }}>
                  Join our platform to grow your business and reach more
                  customers.
                </Text>
              </View>
            </View>
          </View>
        )}
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => setSelected('customer')}
        style={{marginHorizontal: wp(40), marginTop: hp(17)}}>
        {selected === 'customer' ? (
          <LinearGradient
            colors={['#0F52BA', '#8225AF']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={{
              height: hp(151),
              borderRadius: wp(22),
            }}>
            <View style={{marginTop: hp(21), marginHorizontal: wp(27)}}>
              <CustomerIcon />

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(16),
                  }}>
                  Customer
                </Text>
              </View>

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#FFFFFF',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(10),
                  }}>
                  Create a free account to search, connect and book trusted
                  businessmen in your area.
                </Text>
              </View>
            </View>
          </LinearGradient>
        ) : (
          <View
            style={{
              height: hp(151),
              backgroundColor: '#FAF1FF',
              borderRadius: wp(22),
            }}>
            <View style={{marginTop: hp(21), marginLeft: wp(27)}}>
              <CustomerPurpleIcon />

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#000000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(16),
                  }}>
                  Customer
                </Text>
              </View>

              <View style={{marginTop: hp(14)}}>
                <Text
                  style={{
                    color: '#000000',
                    fontFamily: fontFamily.poppins400,
                    fontSize: fontSize(10),
                  }}>
                  Create a free account to search, connect and book trusted
                  businessmen in your area.
                </Text>
              </View>
            </View>
          </View>
        )}
      </TouchableOpacity>

      {/* Continue Button */}
      <View style={{position: 'absolute', width: '100%', bottom: 53}}>
        <View style={{marginHorizontal: 40}}>
          <GradientButton
            title="Continue"
            type="outline"
            onPress={handleContinue}
            disabled={!selected}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default SelectAccountScreen;
