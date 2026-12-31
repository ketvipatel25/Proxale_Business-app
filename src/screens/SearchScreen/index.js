import React, {useState, useCallback, useMemo, useEffect} from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {Images} from '../../assets';
import {fontSize, hp, wp} from '../../utils/helpers';
import {useNavigation, useRoute} from '@react-navigation/native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {fontFamily} from '../../utils/helpers';

const SearchScreen = () => {
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [showCityList, setShowCityList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAllCategories, setShowAllCategories] = useState(false); // See All toggle

  const navigation = useNavigation();
  const route = useRoute();
  const [selectedCity, setSelectedCity] = useState(null);

  useEffect(() => {
    if (route.params?.city) {
      setSelectedCity(route.params.city);
    }
  }, [route.params?.city]);

  // sample data
  const categories = useMemo(
    () => [
      {
        id: 'automative',
        title: 'Automative',
        subtitle: 'Capture Moments with expert photographers.',
        icon: Images.black_icon,
        services: [
          'Auto Accessories',
          'New Car Dealers',
          'Used Car Dealers',
          'Car Wash & Detailing',
          'Gas Stations',
          'Motorcycle Sales & Repair',
          'Auto Service & Parts',
        ],
      },
      {
        id: 'photography',
        title: 'Photography & video',
        subtitle: 'Capture Moments with expert photographers.',
        icon: Images.black_icon,
        services: [
          'Wedding Photography',
          'Portrait Photography',
          'Real Estate Photography',
          'Fashion Photography',
          'Product photographers',
          'Food Photography',
        ],
      },
      {
        id: 'business',
        title: 'Business Services',
        subtitle: 'Capture Moments with expert photographers.',
        icon: Images.black_icon,
        services: [
          'Consultants',
          'Employment Agency',
          'Marketing & Communications',
          'Office Supplies',
          'Printing & Publishing',
        ],
      },
      {
        id: 'computers',
        title: 'Computers & Electronics',
        subtitle: 'Buy, repair, or upgrade your tech..',
        icon: Images.black_icon,
        services: ['Programming & Support', 'Electronics & Accessories'],
      },
      {
        id: 'construction',
        title: 'Construction',
        subtitle: 'Reliable contractors for building projects.',
        icon: Images.black_icon,
        services: [
          'Architects & Engineers',
          'Building Materials',
          'Construction Companies',
          'Electricians',
          'Plaster & Concrete',
          'Plumbers',
        ],
      },
      {
        id: 'courses',
        title: 'Online Courses',
        subtitle: 'Flexible learning anytime, anywhere.',
        icon: Images.black_icon,
        subServices: [
          'Business & Management',
          'Technology & IT',
          'Programming & Coding',
          'Creative Arts & Design',
          'Language & Communication',
          'Personal Development',
          'Health & Wellness',
          'Data Science & Analytics',
          'Marketing & Sales',
          '',
        ],
      },
      {
        id: 'health',
        title: 'Health & Medicine',
        subtitle: 'Capture Moments with expert photographers.',
        icon: Images.black_icon,
        subServices: ['Medicine', 'Surgical', 'Laboratory'],
      },
      {
        id: 'finance',
        title: 'Legal & Finance',
        subtitle: 'Capture Moments with expert photographers.',
        icon: Images.black_icon,
        subServices: [
          'Corporate Law',
          'Notary Services',
          'Accounting & Auditing',
        ],
      },
      {
        id: 'retail',
        title: 'Retail',
        subtitle: 'Shop your favorite products locally or online. ',
        icon: Images.black_icon,
        subServices: [
          'Cards & Gifts ',
          'Clothing & Accessories',
          'Department & Sports',
          'Jewelry',
          'Shoes',
        ],
      },
      {
        id: 'food delivery',
        title: 'Food Delivery',
        subtitle: 'Get meals delivered to your doorstep.',
        icon: Images.black_icon,
        subServices: [
          'Food Delivery',
          'Grocery Delivery',
          'Home-Cooked Meals',
          'Catering',
          'Subscription Boxes',
        ],
      },
    ],
    [],
  );

  // Filter logic: Get all matching subcategories when searching
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const query = searchQuery.toLowerCase();
    const results = [];

    categories.forEach(category => {
      const services = category.services || category.subServices || [];
      const matchedServices = services.filter(service =>
        service.toLowerCase().includes(query),
      );
      matchedServices.forEach(service => {
        results.push({
          id: `${category.id}-${service}`,
          serviceName: service,
          categoryTitle: category.title,
        });
      });
    });

    return results;
  }, [searchQuery, categories]);

  // Normal toggle without animation
  const toggleCategory = useCallback(id => {
    setExpandedCategory(prev => (prev === id ? null : id));
  }, []);

  // Prepare display categories for "See All" logic
  const displayCategories = useMemo(() => {
    if (showAllCategories) return categories;
    return [
      ...categories.slice(0, 6),
      {id: 'see_all', title: 'See All', icon: Images.black_icon},
    ];
  }, [showAllCategories, categories]);

  // Category Item
  const CategoryItem = useCallback(
    ({item}) => {
      if (item.id === 'see_all') {
        return (
          <TouchableOpacity
            onPress={() => setShowAllCategories(true)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginLeft: wp(22),
              // marginHorizontal:wp(22),
              marginTop: hp(20),
            }}>
            <Image
              source={item.icon}
              style={{
                width: wp(21),
                height: hp(20),
                resizeMode: 'contain',
                marginRight: 10,
              }}
            />
            <Text
              style={{
                fontSize: fontSize(15),
                fontFamily: fontFamily.poppins500,
                color: '#000000',
              }}>
              {item.title}
            </Text>
          </TouchableOpacity>
        );
      }

      const isExpanded = expandedCategory === item.id;

      return (
        <View>
          <View
            style={{
              marginLeft: wp(22),
              // marginHorizontal:wp(22),
              flexDirection: 'row',
              marginTop: hp(20),
              justifyContent: 'space-between',
              alignItems: 'flex-start',
            }}>
            <TouchableOpacity
              onPress={() => toggleCategory(item.id)}
              style={{flexDirection: 'row', alignItems: 'flex-start', flex: 1}}
              activeOpacity={0.7}>
              <Image
                source={item.icon}
                style={{
                  width: wp(21),
                  height: hp(20),
                  resizeMode: 'contain',
                  marginRight: wp(10),
                }}
              />
              <View style={{flexDirection: 'column', flex: 1}}>
                <Text
                  style={{
                    color: '#000000',
                    fontSize: fontSize(15),
                    fontFamily: fontFamily.poppins500,
                  }}>
                  {item.title}
                </Text>
                {item.subtitle && (
                  <Text
                    style={{
                      color: '#A6A6A6',
                      fontSize: fontSize(12),
                      fontFamily: fontFamily.poppins400,
                      marginTop: 4,
                    }}>
                    {item.subtitle}
                  </Text>
                )}
              </View>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => toggleCategory(item.id)}
              style={{padding: wp(15)}}
              activeOpacity={0.7}>
              <Image
                source={Images.icon_tab}
                style={{
                  width: wp(6),
                  height: hp(12),
                  resizeMode: 'contain',
                  transform: [{rotate: isExpanded ? '180deg' : '0deg'}],
                }}
              />
            </TouchableOpacity>
          </View>

          {isExpanded && (
            <View
              style={{
                marginHorizontal: wp(55),
                marginTop: hp(13),
                //  marginRight: 30
              }}>
              <FlatList
                data={item.services || item.subServices}
                keyExtractor={(s, idx) => `${item.id}-srv-${idx}`}
                scrollEnabled={false}
                renderItem={({item: srv}) => (
                  <TouchableOpacity
                    onPress={() =>
                      navigation.navigate('PhotoStudioScreen', {
                        city: selectedCity,
                      })
                    }>
                    <Text
                      style={{
                        fontSize: fontSize(14),
                        color: '#000',
                        marginBottom: 8,
                        fontFamily: fontFamily.poppins400,
                      }}>
                      {srv}
                    </Text>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          <View
            style={{
              height: 1,
              backgroundColor: '#EEEEEE',
              width: '100%',
              marginTop: 20,
            }}
          />
        </View>
      );
    },
    [expandedCategory, toggleCategory],
  );

  const SearchResultItem = useCallback(
    ({item}) => (
      <View>
        <TouchableOpacity
          onPress={() =>
            navigation.navigate('PhotoStudioScreen', {city: selectedCity})
          }
          style={{marginLeft: 35, marginRight: 30, marginTop: hp(15)}}>
          <Text
            style={{
              fontSize: fontSize(14),
              color: '#000',
              fontFamily: fontFamily.poppins400,
            }}>
            {item.serviceName}
          </Text>
        </TouchableOpacity>

        <View style={{marginTop: 5}} />
      </View>
    ),
    [selectedCity],
  );

  const renderCategory = useCallback(
    ({item}) => <CategoryItem item={item} />,
    [CategoryItem],
  );
  const renderSearchResult = useCallback(
    ({item}) => <SearchResultItem item={item} />,
    [SearchResultItem],
  );
  const isSearching = searchQuery.trim().length > 0;

  return (
    <SafeAreaView style={{flex: 1, backgroundColor: '#fff'}}>
      {/* // <ScreenWrapper> */}
      <KeyboardAvoidingView
        style={{flex: 1}}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        {/* Header */}

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: hp(15),
            // marginLeft: hp(25)
            marginHorizontal: wp(22),
          }}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Image
              source={Images.back_icon}
              style={{width: 16, height: 16, marginRight: wp(30)}}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('SearchCityScreen')}
            style={{flexDirection: 'row', alignItems: 'center'}}>
            <Text
              style={{
                fontSize: fontSize(14),
                color: '#000000',
                fontFamily: fontFamily.poppins500,
                marginRight: wp(30),
              }}>
              {selectedCity ? selectedCity : 'Enter Your City'}
            </Text>

            <Image
              source={Images.tab_icon}
              // style={{width: wp(6), height: hp(12), resizeMode: 'contain'}}
              style={{width: wp(12), height: wp(12), resizeMode: 'contain'}}
            />
          </TouchableOpacity>
        </View>

        {/* Search Box */}
        <View
          style={{
            borderColor: '#BBBBBB',
            // width: wp(340),
            marginHorizontal: wp(17),
            height: hp(44),
            borderRadius: 25,
            alignSelf: 'center',
            borderWidth: 1,
            marginTop: 20,
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: 20,
          }}>
          <Image
            source={Images.search_icon}
            style={{height: hp(15.33), width: wp(15), resizeMode: 'contain'}}
          />
          <TextInput
            style={{
              // fontWeight: "500",
              fontFamily: fontFamily.poppins500,
              fontSize: fontSize(14),
              color: '#000000',
              marginLeft: 10,
              flex: 1,
            }}
            placeholder="E.g. photographers"
            placeholderTextColor="#9F9F9F"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {isSearching ? (
          searchResults.length === 0 ? (
            <View
              style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
              <Text
                style={{
                  fontSize: fontSize(16),
                  color: '#666',
                  fontFamily: fontFamily.poppins500,
                }}>
                No services found for "{searchQuery}"
              </Text>
            </View>
          ) : (
            <FlatList
              data={searchResults}
              keyExtractor={item => item.id}
              renderItem={renderSearchResult}
              showsVerticalScrollIndicator={true}
              contentContainerStyle={{paddingBottom: hp(150), paddingTop: 20}}
            />
          )
        ) : (
          <FlatList
            data={displayCategories}
            keyExtractor={item => item.id}
            renderItem={renderCategory}
            showsVerticalScrollIndicator={true}
            contentContainerStyle={{paddingBottom: hp(180)}}
            extraData={expandedCategory}
            initialNumToRender={4}
            windowSize={6}
            ListHeaderComponent={() => (
              <View style={{marginTop: 20}}>
                <View
                  style={{
                    height: 1,
                    backgroundColor: '#EEEEEE',
                    width: '100%',
                    marginBottom: 20,
                  }}
                />
                <Text
                  style={{
                    fontSize: fontSize(15),
                    color: '#000',
                    fontFamily: fontFamily.poppins500,
                    // marginLeft: 30,
                    marginHorizontal: wp(18),
                    marginBottom: 20,
                  }}>
                  All Categories
                </Text>
                <View
                  style={{height: 1, backgroundColor: '#EEEEEE', width: '100%'}}
                />
              </View>
            )}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
    // </ScreenWrapper>
  );
};

export default SearchScreen;
