import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { images } from '../../constants/images';
import Styles from './style';

const HomeHeader = ({
  searchIcon,
  notificationIcon,
  onPressSearch,
  onPressNotification,
  avatarImage,
  onPressAvatar,
}) => {
  return (
    <View style={Styles.container}>
      <View style={Styles.logoContainer}>
        <Image 
          source={images.logo} 
          style={Styles.logo}
          resizeMode="contain"
        />
      </View>

      <View style={Styles.rightContainer}>
        {searchIcon && (
          <TouchableOpacity style={Styles.iconButton} onPress={onPressSearch}>
            <Image 
              source={searchIcon} 
              style={Styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        
        {notificationIcon && (
          <TouchableOpacity style={Styles.iconButton} onPress={onPressNotification}>
            <Image 
              source={notificationIcon} 
              style={Styles.icon}
              resizeMode="contain"
            />
          </TouchableOpacity>
        )}
        
        {avatarImage && (
          <TouchableOpacity style={Styles.avatarButton} onPress={onPressAvatar}>
            <Image 
              source={avatarImage} 
              style={Styles.avatar}
              resizeMode="cover"
            />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default HomeHeader;

