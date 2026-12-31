import React, {useState} from 'react';
import {Text, View, Image, TouchableOpacity, FlatList} from 'react-native';
import {fontFamily, hp, wp} from '../../utils/helpers';
import {Images} from '../../assets';
import {useNavigation} from '@react-navigation/native';
import {fontSize} from '../../utils/helpers';
import {SafeAreaView} from 'react-native-safe-area-context';
import {colors} from '../../utils/colors';

const CustomerPrivacySetting = () => {
  const navigation = useNavigation();
  const [selectedOptions, setSelectedOptions] = useState({
    mobile: 'all',
    email: 'all',
  });

  // 📋 Data for FlatList
  const privacyOptions = [
    {
      id: '1',
      title: 'Location Sharing',
      key: 'mobile',
      options: [
        {label: 'Always', value: 'all'},
        {label: 'While Using App', value: 'customers'},
        {label: 'Never (Location hidden)', value: 'none'}, // ✅ NEW OPTION
      ],
    },
    {
      id: '2',
      title: 'Who Can Contact You',
      key: 'email',
      options: [
        {label: 'Everyone', value: 'all'},
        {label: 'Verified Vendors Only', value: 'customers'},
        {label: ' Only Approved Vendors', value: 'me'}, // ✅ NEW OPTION
      ],
    },
    {
      id: '3',
      title: 'Data Sharing & Ads',
      key: 'email',
      options: [
        {label: 'Personalized Ads', value: 'all'},
        {
          label: 'Share Data with Analytics Third-Parties',
          value: 'customers',
        },
        // {label: ' Only Approved Vendors', value: 'me'}, // ✅ NEW OPTION
      ],
    },
  ];

  const handleSelect = (sectionKey, option) => {
    setSelectedOptions(prev => ({...prev, [sectionKey]: option}));
  };

  // 🔁 Render function for FlatList
  const renderItem = ({item, index}) => (
    <View>
      {/* Section title */}
      <View
        style={{
          marginTop: hp(23),
          marginHorizontal: wp(17),
        }}>
        <Text
          style={{
            color: '#000000',
            fontSize: fontSize(12),
            fontFamily: fontFamily.poppins600,
          }}>
          {item.title}
        </Text>
      </View>
      {item.options.map((option, index) => (
        <TouchableOpacity
          key={option.value}
          onPress={() => handleSelect(item.key, option.value)}
          style={{
            marginHorizontal: wp(17),
            marginTop: index === 0 ? hp(19) : hp(10),
            flexDirection: 'row',
            alignItems: 'center',
          }}>
          <View
            style={{
              width: 16,
              height: 16,
              borderRadius: 8,
              borderWidth: 1,
              borderColor: '#000000',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            {selectedOptions[item.key] === option.value && (
              <View
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 6,
                  backgroundColor: '#0F52BA',
                }}
              />
            )}
          </View>

          <Text
            style={{
              color: '#000000',
              fontSize: fontSize(15),
              fontFamily: fontFamily.poppins400,
              marginLeft: wp(14),
            }}>
            {option.label}
          </Text>
        </TouchableOpacity>
      ))}
      {index !== privacyOptions.length - 1 && (
        <View
          style={{
            marginHorizontal: wp(25),
            borderWidth: 1,
            borderColor: '#E7E7E7',
            marginTop: hp(23),
          }}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: colors.white}}>
      {/* Header */}
      <View
        style={{
          marginTop: hp(15),
          marginHorizontal: wp(22),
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
            Privacy Settings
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

      {/* FlatList */}
      <FlatList
        data={privacyOptions}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

export default CustomerPrivacySetting;
