import { StyleSheet, View, ScrollView, TouchableOpacity, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React from 'react';
import ProfileHeader from '../../components/ProfileHeader';
import ProfileInfo from '../../components/ProfileInfo';
import PostCard from '../../components/PostCard/PostCard';
import { profileData, postData } from '../../utils/data';
import { goBack } from '../../services/NavigationService';
import Icon from '../../constants/icomoon/IcoMoon';
import colors from '../../constants/colors';
import { typography } from '../../constants/typography';

const ProfileScreen = () => {
  const [activeTab, setActiveTab] = React.useState('posts');

  const tabs = [
    { id: 'posts', label: 'Posts', icon: 'Document1' },
    { id: 'stories', label: 'Stories', icon: 'Camera-Square1' },
    { id: 'reels', label: 'Reels', icon: 'shape' },
  ];

  const renderPost = ({ item }) => (
    <PostCard
      postImage={item.postImage}
      profileImage={item.profileImage}
      name={item.name}
      date={item.date}
      description={item.description}
      likes={item.likes}
      comments={item.comments}
      shares={item.shares}
      earnings={item.earnings}
      onPressMore={() => {}}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <ProfileHeader
          backgroundImage={profileData.backgroundImage}
          onPressBack={goBack}
          onPressNotification={() => {}}
          onPressMore={() => {}}
        />

        <ProfileInfo
          profileImage={profileData.profileImage}
          name={profileData.name}
          description={profileData.description}
          allTimeProfit={profileData.allTimeProfit}
          balance={profileData.balance}
          monthlyEarnings={profileData.monthlyEarnings}
          posts={profileData.posts}
          followers={profileData.followers}
          following={profileData.following}
          likes={profileData.likes}
          onPressUnfollow={() => console.log('Unfollow pressed')}
          onPressMessage={() => console.log('Message pressed')}
          onPressDollar={() => console.log('Dollar pressed')}
        />

        <View style={styles.tabsContainer}>
          {tabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[styles.tab, activeTab === tab.id && styles.activeTab]}
              onPress={() => setActiveTab(tab.id)}
              activeOpacity={0.7}
            >
              <Icon 
                name={tab.icon} 
                size={18} 
                color={activeTab === tab.id ? colors.white : '#8E8E93'} 
              />
              <Text style={[styles.tabText, activeTab === tab.id && styles.activeTabText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.postsContainer}>
          {postData.map((item) => (
            <PostCard
              key={item.id}
              postImage={item.postImage}
              profileImage={item.profileImage}
              name={item.name}
              date={item.date}
              description={item.description}
              likes={item.likes}
              comments={item.comments}
              shares={item.shares}
              earnings={item.earnings}
              onPressMore={() => {}}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#16172e',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#16172e',
  },
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: '#16172e',
    paddingHorizontal: 20,
    paddingVertical: 20,
    justifyContent: 'center',
    gap: 12,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
    backgroundColor: 'transparent',
    gap: 8,
  },
  activeTab: {
    backgroundColor: '#2d2e4a',
  },
  tabText: {
    color: colors.textSecondary,
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
  },
  activeTabText: {
    color: colors.white,
    fontWeight: typography.weight.semiBold,
  },
  postsContainer: {
    padding: 10,
    backgroundColor: '#16172e',
  },
});