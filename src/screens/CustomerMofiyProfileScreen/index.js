import React from 'react';
import {View, Text, Image, TouchableOpacity, ScrollView} from 'react-native';
import {EditIcon, Images, WhiteEditIcon} from '../../assets';
import {hp, wp, fontFamily, fontSize} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import GradientButton from '../../components/GradientButton';
import {colors} from '../../utils/colors';
import {SafeAreaView} from 'react-native-safe-area-context';
// import ScreenWrapper from "../../components/ScreenWrapper";
const CustomerModifyProfileScreen = () => {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      {/* // <ScreenWrapper> */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 40}}>
        <View
          style={{
            marginTop: hp(20),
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
              Profile Setting
            </Text>
          </View>
        </View>
        <View
          style={{
            width: '100%',
            borderWidth: 1,
            borderColor: '#F2F2F2',
            marginTop: hp(15),
          }}></View>

        <View
          style={{
            alignItems: 'center',
            marginTop: hp(23),
          }}>
          <Image
            source={Images.star_studio_circle_image}
            style={{width: wp(80), height: hp(80), resizeMode: 'contain'}}
          />
          <TouchableOpacity onPress={() => console.log('edit icon')}>
            <View
              style={{
                width: wp(20),
                height: wp(20),
                borderRadius: 20,
                backgroundColor: '#623EF4',
                bottom: hp(25),
                left: wp(30),
                alignItems: 'center',
                justifyContent: 'center',
              }}>
              <WhiteEditIcon />
            </View>
          </TouchableOpacity>
        </View>

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(33),
          }}>
          {/* Row content */}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: '#8225AF',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Profile Details
            </Text>
            {/* <TouchableOpacity onPress={()=>navigation.navigate("ProfileDetails")}> */}
            <Image
              source={Images.edit_icon}
              style={{
                width: 15.27,
                height: 15.27,
                resizeMode: 'contain',
              }}
            />
            {/* </TouchableOpacity> */}
          </View>

          {/* Divider Line */}
          <View
            style={{
              width: '100%',
              borderWidth: 1,
              borderColor: '#E7E7E7',
              marginTop: hp(20),
            }}
          />
        </View>

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(15),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
            }}>
            Name
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins600,
              // marginTop: hp(10),
            }}>
            Jit Shrimali
          </Text>
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(33),
          }}>
          {/* Row content */}

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
            <Text
              style={{
                color: '#8225AF',
                fontSize: fontSize(14),
                fontFamily: fontFamily.poppins400,
              }}>
              Contact Details
            </Text>
            {/* <TouchableOpacity onPress={()=>navigation.navigate("ProfileDetails")}> */}
            <Image
              source={Images.edit_icon}
              style={{
                width: 15.27,
                height: 15.27,
                resizeMode: 'contain',
              }}
            />
            {/* </TouchableOpacity> */}
          </View>

          {/* Divider Line */}
          <View
            style={{
              width: '100%',
              borderWidth: 1,
              borderColor: '#E7E7E7',
              marginTop: hp(20),
            }}
          />
        </View>
        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(23),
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
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins600,
              // marginTop: hp(10),
            }}>
            B01, Ganshyam Society Gandhinagar 302810, Gujarat, India
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
            }}>
            Phone
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins600,
              // marginTop: hp(10),
            }}>
            +91 90000 00001
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(23),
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
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins600,
              // marginTop: hp(10),
            }}>
            jit.shrimali@gmail.com
          </Text>
        </View>

        {/*      
<View
  style={{
    marginHorizontal: wp(17),
    marginTop: hp(31),
  }}
>
   
  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <Text
      style={{
        color: "#0F52BA",
        fontSize: fontSize(14),
        fontFamily:fontFamily.poppins400
      }}
    >
      Contact Details
    </Text>
    <TouchableOpacity onPress={()=>navigation.navigate("ContactDetails")}>
    <Image
      source={Images.edit_icon}
      style={{
        width: 15.27,
        height: 15.27,
        resizeMode: "contain",
      }}
    />
     </TouchableOpacity>
  </View> */}

        {/* Divider Line */}
        <View
          style={{
            // width: '100%',
            marginHorizontal: wp(17),
            borderWidth: 1,
            borderColor: '#E7E7E7',
            marginTop: hp(20),
          }}
        />
        {/* </View> */}
        {/* <View
  style={{
    marginHorizontal: wp(17),
    marginTop: hp(20),
  }}
>
  <Text style={{ color: "#000000", }}>
    <Text style={{fontFamily:fontFamily.poppins400, fontSize:fontSize(12) }}>Location </Text>
    <Text style={{ color: "#9B9B9B", fontFamily:fontFamily.poppins400,fontSize:fontSize(10) }}>(This location visible in the list)</Text>
  </Text>
  <Text 
    style={{
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins600,
    marginTop:hp(10)
  }}>Ahmedabad, Gujarat 342213, India</Text>
</View>


<View style={{
  marginHorizontal:wp(17),
  marginTop:hp(23)
}}> 
  <Text style={{
    color:"#000000",
    fontSize:fontSize(12),
    fontFamily:fontFamily.poppins400
  }}>Phone</Text>

   <Text style={{
    color:"#000000",
    fontSize:fontSize(16),
  fontFamily:fontFamily.poppins600,
    marginTop:hp(10)
  }}>+91 90000 00001</Text>
</View>


<View style={{
  marginHorizontal:wp(17),
  marginTop:hp(23)
}}> 
  <Text style={{
    color:"#000000",
    fontSize:fontSize(12),
    fontFamily:fontFamily.poppins400
  }}>Email</Text>

   <Text style={{
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins600,
    marginTop:hp(10)
  }}>starstudio@gmail.com</Text>
</View>


<View style={{
  marginHorizontal:wp(17),
  marginTop:hp(23)
}}> 
  <Text style={{
    color:"#000000",
    fontSize:fontSize(12),
    fontFamily:fontFamily.poppins400
  }}>Website</Text>

   <Text style={{
    color:"#000000",
    fontSize:fontSize(16),
    fontFamily:fontFamily.poppins600,
    marginTop:hp(10)
  }}>www.starstudio.com</Text>
</View> */}

        {/* <View style={{
  width:"100%",
  borderWidth:1,
  borderColor:"#E7E7E7",
  marginTop:hp(20)
}}/> */}

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(23),
          }}>
          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(16),
              fontFamily: fontFamily.poppins600,
            }}>
            Delete Profile
          </Text>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(12),
              fontFamily: fontFamily.poppins400,
              marginTop: hp(10),
            }}>
            By clicking the 'delete' button, your profile and data will{'\n'}be
            permanently erased.
          </Text>
        </View>

        <View
          style={{
            marginHorizontal: wp(17),
            marginTop: hp(16),
            alignItems: 'flex-start',
          }}>
          <GradientButton
            height={40}
            type="filled"
            title={'Delete Account'}
            buttonStyle={{
              width: 162,
              alignItems: 'flex-start', // ✅ left align text
              justifyContent: 'center',
              // paddingLeft: wp(28),      // ✅ space from left edge
              alignItems: 'center',
            }}
            textStyle={{
              // textAlign: "left",        // ✅ text left align
              fontSize: fontSize(14),
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default CustomerModifyProfileScreen;
