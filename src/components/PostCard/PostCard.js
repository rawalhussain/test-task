import { Text, View, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import Icon from '../../constants/icomoon/IcoMoon';
import colors from '../../constants/colors';
import { icons } from '../../constants/icons';
import styles from './styel';

const PostCard = ({ 
  postImage, 
  profileImage, 
  name, 
  date, 
  description, 
  likes, 
  comments, 
  shares, 
  earnings,
  onPressMore 
}) => {
  const stats = [
    { id: 'likes', icon: 'Icon', value: likes, color: '#8E8E93' },
    { id: 'comments', icon: 'Chat-Round-Line', value: comments, color: '#8E8E93' },
    { id: 'shares', icon: 'Icon-copy', value: shares, color: '#8E8E93' },
    { id: 'reactions', icon: 'shape-3', value: 99, color: '#8E8E93' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={profileImage} style={styles.profileImage} />
        <View style={styles.headerInfo}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.date}>{date}</Text>
        </View>
        <TouchableOpacity onPress={onPressMore}>
          <Image source={icons.more} style={{ width: 24, height: 24 ,marginRight: 6}} tintColor={colors.white} />
        </TouchableOpacity>
      </View>

      <View style={styles.postImageContainer}>
        <Image source={postImage} style={styles.postImage} />
      </View>

      {description && (
        <Text style={styles.description} numberOfLines={3}>
          {description}
        </Text>
      )}

      <View style={styles.statsContainer}>
        {stats.map((stat) => (
          <View key={stat.id} style={styles.statItem}>
            <Icon name={stat.icon} size={18} color={stat.color} />
            <Text style={styles.statText}>{formatNumber(stat.value)}</Text>
          </View>
        ))}

        <View style={styles.earningsContainer}>
          <Icon name="Dollar-Minimalistic" size={16} color={colors.white} />
        </View>
      </View>
    </View>
  );
};

const formatNumber = (num) => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'm';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};

export default PostCard;
