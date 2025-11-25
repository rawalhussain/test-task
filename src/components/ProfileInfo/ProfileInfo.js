import { View, Image, Text, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from '../../constants/icomoon/IcoMoon';
import colors from '../../constants/colors';
import styles, { ICON_SIZE } from './style';

const ProfileInfo = ({
  profileImage,
  name,
  description,
  allTimeProfit,
  balance,
  monthlyEarnings,
  posts,
  followers,
  following,
  likes,
  onPressUnfollow,
  onPressMessage,
  onPressDollar,
}) => {
  const actionButtons = [
    {
      id: 'unfollow',
      label: 'Unfollow',
      icon: 'User-Plus',
      onPress: onPressUnfollow,
      style: styles.unfollowButton,
      textStyle: styles.buttonText,
      useIcon: true,
    },
    {
      id: 'message',
      label: 'Message',
      icon: 'Chat-Round-Line',
      onPress: onPressMessage,
      style: styles.messageButton,
      textStyle: styles.buttonText,
      useIcon: true,
    },
  ];

  const earningsData = [
    { id: 'profit', label: 'All time profit', value: allTimeProfit },
    { id: 'balance', label: 'Balance', value: balance },
    { id: 'earnings', label: 'Monthly earnings', value: monthlyEarnings },
  ];

  const socialStats = [
    { id: 'posts', label: 'Posts', value: posts },
    { id: 'followers', label: 'Followers', value: followers },
    { id: 'following', label: 'Following', value: following },
    { id: 'likes', label: 'Likes', value: likes },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.profileImageContainer}>
        <Image 
          source={profileImage} 
          style={styles.profileImage}
          resizeMode="cover"
        />
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.description}>{description}</Text>

      <View style={styles.actionButtonsContainer}>
        {actionButtons.map((button) => (
          <TouchableOpacity
            key={button.id}
            style={[styles.actionButton, button.style]}
            onPress={button.onPress}
            activeOpacity={0.8}
          >
            {button.useIcon ? (
              <Icon name={button.icon} size={ICON_SIZE} color={colors.white} />
            ) : (
              <Image 
                source={button.icon} 
                style={styles.buttonIcon}
                resizeMode="contain"
              />
            )}
            <Text style={button.textStyle}>{button.label}</Text>
          </TouchableOpacity>
        ))}

        <TouchableOpacity
          style={styles.dollarButton}
          onPress={onPressDollar}
          activeOpacity={0.8}
        >
          <Icon name="Dollar-Minimalistic" size={ICON_SIZE} color={colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.earningsContainer}>
        {earningsData.map((stat) => (
          <View key={stat.id} style={styles.earningItem}>
            <Text style={styles.earningLabel}>{stat.label}</Text>
            <Text style={styles.earningValue}>{stat.value}</Text>
          </View>
        ))}
      </View>

      <View style={styles.socialStatsContainer}>
        {socialStats.map((stat, index) => (
          <React.Fragment key={stat.id}>
            <View style={styles.socialStatItem}>
              <Text style={styles.socialStatValue}>{stat.value}</Text>
              <Text style={styles.socialStatLabel}>{stat.label}</Text>
            </View>
            {index < socialStats.length - 1 && (
              <View style={styles.statDivider} />
            )}
          </React.Fragment>
        ))}
      </View>
    </View>
  );
};

export default ProfileInfo;

