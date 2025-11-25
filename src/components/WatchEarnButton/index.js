import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import styles from './styles';

const WatchEarnButton = ({ onPress }) => {
  return (
    <View style={styles.watchEarnButtonWrapper}>
      <LinearGradient
        colors={['rgba(255, 208, 215, 1)', 'rgba(255, 208, 215, 0.3)']}
        style={styles.gradientBorder}
        start={{ x: 0.5, y: 0.5 }}
        end={{ x: 1, y: 1 }}
      >
        <TouchableOpacity style={styles.watchEarnButton} activeOpacity={0.8} onPress={onPress}>
          <LinearGradient
            colors={['#E85D75', '#D8456B']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientButton}
          >
            <Text style={styles.watchEarnText}>Watch & Earn</Text>
          </LinearGradient>
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
};

export default WatchEarnButton;

