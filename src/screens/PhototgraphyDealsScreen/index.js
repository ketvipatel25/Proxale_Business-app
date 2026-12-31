import React from 'react';
import {Text, View, TouchableOpacity, Image, FlatList} from 'react-native';
import {hp, fontFamily, wp, fontSize} from '../../utils/helpers';
import {useNavigation} from '@react-navigation/native';
import {Images} from '../../assets';
import {SafeAreaView} from 'react-native-safe-area-context';
const PhotographyDealsScreen = () => {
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

  const navigation = useNavigation();
  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: 15,
          marginHorizontal: 22,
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
            Photography Deals
          </Text>
        </View>
        <TouchableOpacity>
          <Image
            source={Images.photodeals_icon}
            style={{width: 16, height: 10, resizeMode: 'contain'}}
          />
        </TouchableOpacity>
      </View>

      <View
        style={{
          height: 1,
          backgroundColor: '#F2F2F2',
          width: '100%',
          marginTop: hp(16),
        }}
      />

      <View style={{marginHorizontal: wp(22)}}>
        <FlatList
          data={featuredData}
          keyExtractor={item => item.id}
          numColumns={2} // 2 cards per row
          columnWrapperStyle={{justifyContent: 'space-between'}}
          contentContainerStyle={{paddingBottom: hp(150), paddingTop: hp(16)}}
          //  scrollEnabled={false}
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
                marginBottom: hp(19),
                borderWidth: 1,
                borderColor: '#E5E5E5',
                overflow: 'hidden',
              }}>
              {/* Card Image */}
              <Image
                source={item.image}
                style={{width: '100%', height: hp(155.87), resizeMode: 'cover'}}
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
                  style={{width: wp(18), height: hp(18), resizeMode: 'contain'}}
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
                      width: wp(8),
                      height: hp(8),
                      marginLeft: wp(5),
                      resizeMode: 'contain',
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
                  marginTop: hp(15),
                  marginLeft: wp(8),
                }}>
                {item.title}
              </Text>

              {/* Price + Rating */}
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  marginTop: hp(10),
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
                    style={{width: wp(10.53), height: hp(10), marginRight: 7}}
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
    </SafeAreaView>
  );
};
export default PhotographyDealsScreen;
