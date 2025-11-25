import { FlatList, ScrollView, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useState } from 'react';
import Styles from './style';
import { icons } from '../../constants/icons';
import { images } from '../../constants/images';
import HomeHeader from '../../components/HomeHeader';
import { screens } from '../../constants/screenConstants';
import { navigate } from '../../services/NavigationService';
import PaymentsCard from '../../components/PaymentsCard';
import ExchangeCard from '../../components/ExchangeCard';
import WalletCard from '../../components/WalletCard';
import MessengerCard from '../../components/MessengerCard';
import WatchEarnButton from '../../components/WatchEarnButton';
import FilterDropdown from '../../components/FilterDropdown';
import { cardData, postData } from '../../utils/data';
import Card from '../../components/Card';
import PostCard from '../../components/PostCard/PostCard';



const HomeScreen = () => {
  const [selectedFilter, setSelectedFilter] = useState('recommended');

  const handleCardPress = (item) => {
    navigate(screens.story, { item });
  };

  const handleFilterChange = (filterId) => {
    setSelectedFilter(filterId);
    console.log('Selected filter:', filterId);
  };

  // Data for Payments section
  const paymentsData = [
    { id: '1', name: 'Starbucks', amount: '- $17.00', icon: icons.starbucks },
    { id: '2', name: 'Coinbase', amount: '+ $1400.00', icon: icons.coinbase },
    { id: '3', name: 'Spotify', amount: '- $12.99', icon: icons.starbucks },
  ];

  const renderCard = ({ item }) => (
    <Card
      mainImage={item.mainImage}
      profileImage={item.profileImage}
      name={item.name}
      onPress={() => handleCardPress(item)}
    />
  );
  // Data for Exchange section
  const exchangeData = [
    { id: '1', name: 'Bitcoin', symbol: 'BTC', price: '$97,022.80', change: '0.41%', isUp: true, icon: icons.btc },
    { id: '2', name: 'Ethereum', symbol: 'ETH', price: '$1,831.58', change: '0.41%', isUp: false, icon: icons.ethereum },
    { id: '3', name: 'Solana', symbol: 'SOL', price: '$150.31', change: '0.32%', isUp: true, icon: icons.btc },
  ];

  // Data for Messenger section
  const messengerData = [
    { id: '1', name: 'Leo Tanaka', message: 'Haha! Sasha, that\'...', avatar: images.userOne },
    { id: '2', name: 'Eli Navarro', message: 'Haha! Sasha, that\'...', avatar: images.userSecond },
    { id: '3', name: 'Adrian Walker', message: 'See you tomorrow!', avatar: images.userThired },
  ];

  return (
    <SafeAreaView style={Styles.container}>
      <HomeHeader
        searchIcon={icons.search}
        notificationIcon={icons.notification}
        onPressSearch={() => {}}
        onPressNotification={() => {}}
        avatarImage={images.avatar}
        onPressAvatar={() => { navigate(screens.profile) }}
      />
           <FlatList
          data={cardData}
          renderItem={renderCard}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={Styles.cardsContainer}
          style={Styles.cardsScrollView}
        />
      
      <ScrollView style={Styles.mainContent} showsVerticalScrollIndicator={false}>
        <View style={Styles.gridContainer}>
          {/* Top Row */}
          <View style={Styles.row}>
            <PaymentsCard data={paymentsData} />
            <ExchangeCard data={exchangeData} />
          </View>

          {/* QR Code Scanner */}
          <View style={Styles.scannerContainer}>
<Image source={icons.sanner} style={Styles.scanner} />
</View>

          {/* Bottom Row */}
          <View style={Styles.row}>
            <WalletCard 
              totalAmount="$3,103.31"
              changeAmount="$102.10"
              changePercent="1.2%"
            />
            <MessengerCard data={messengerData} />
          </View>
        </View>

        <WatchEarnButton onPress={() => {}} />

        <FilterDropdown 
          selectedFilter={selectedFilter}
          onFilterChange={handleFilterChange}
        />
        
        {/* Posts Section */}
        <View style={Styles.postContainer}>
          {postData.map((post) => (
            <PostCard
              key={post.id}
              postImage={post.postImage}
              profileImage={post.profileImage}
              name={post.name}
              date={post.date}
              description={post.description}
              likes={post.likes}
              comments={post.comments}
              shares={post.shares}
              earnings={post.earnings}
            />
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;
