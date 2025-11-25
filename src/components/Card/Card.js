import React from 'react';
import { View, Image, Text, TouchableOpacity } from 'react-native';
import Styles from './style';

const Card = ({ mainImage, profileImage, name, isSelected = false, onPress }) => {
  return (
    <TouchableOpacity 
      style={[Styles.card, isSelected && Styles.cardSelected]}
      onPress={onPress}
      activeOpacity={0.9}
    >
      <Image 
        source={mainImage} 
        style={Styles.mainImage}
        resizeMode="cover"
      />
      <View style={Styles.bottomOverlay}>
        <Image 
          source={profileImage} 
          style={Styles.profileImage}
          resizeMode="cover"
        />
        <Text style={Styles.name} numberOfLines={1}>
          {name}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

export default Card;

