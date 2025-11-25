import { View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { icons } from '../../constants/icons';
import styles from './style';

const ProfileHeader = ({
  backgroundImage,
  onPressBack,
  onPressNotification,
  onPressMore,
}) => {
  const rightIcons = [
    {
      id: 'notification',
      icon: icons.notification,
      onPress: onPressNotification,
    },
    {
      id: 'more',
      icon: icons.more,
      onPress: onPressMore,
    },
  ];

  return (
    <View style={styles.container}>
      <Image 
        source={backgroundImage} 
        style={styles.backgroundImage} 
        resizeMode="cover"
      />
      
      <View style={styles.overlay} />

      <TouchableOpacity 
        style={styles.backButton} 
        onPress={onPressBack}
        activeOpacity={0.7}
      >
        <Image 
          source={icons.back} 
          style={styles.iconImage} 
          resizeMode="contain"
        />
      </TouchableOpacity>

      <View style={styles.rightIconsContainer}>
        {rightIcons.map((item, index) => (
          <TouchableOpacity
            key={item.id}
            style={[
              styles.iconButton,
              index > 0 && styles.iconButtonSpacing
            ]}
            onPress={item.onPress}
            activeOpacity={0.7}
          >
            <Image 
              source={item.icon} 
              style={styles.iconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default ProfileHeader;

