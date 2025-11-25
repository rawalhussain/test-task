import React, { useState, useEffect } from 'react';
import {
  View,
  Image,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Styles from './style';
import { goBack } from '../../services/NavigationService';
import { icons } from '../../constants/icons';
import Icon from '../../constants/icomoon/IcoMoon';
import colors from '../../constants/colors';


const { width, height } = Dimensions.get('window');

const StoryScreen = ({ route }) => {
  const { item } = route.params;
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(item.likes || 4889);
  const [progress] = useState(new Animated.Value(0));
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 5000,
      useNativeDriver: false,
    }).start();
  }, []);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount(liked ? likeCount - 1 : likeCount + 1);
  };

  const progressWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={Styles.container}>
      <StatusBar barStyle="light-content" />
      
      <Image
        source={item.mainImage}
        style={Styles.backgroundImage}
        resizeMode="cover"
      />


      <SafeAreaView style={Styles.safeArea} edges={['top']}>
        <View style={Styles.topSection}>
          <View style={Styles.progressBarContainer}>
            <View style={Styles.progressBarBackground}>
              <Animated.View
                style={[
                  Styles.progressBarFill,
                  { width: progressWidth },
                ]}
              />
            </View>
          </View>

          <View style={Styles.headerContainer}>
            <TouchableOpacity style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={Styles.recommendedText}>Recommended</Text>
              <Image source={icons.arrowdown} style={{ width: 18, height: 18 }} resizeMode="contain"  tintColor={colors.white}/>
            </TouchableOpacity>
            <TouchableOpacity onPress={goBack} style={Styles.closeButton}>
            <Image source={icons.closecircle} style={{ width: 18, height: 18 }} resizeMode="contain"  tintColor={colors.white}/>
            </TouchableOpacity>
          </View>
        </View>

        <View style={Styles.bottomSection}>
          <View style={Styles.leftSection}>
            <View style={Styles.profileContainer}>
             
              <View style={Styles.profileInfo}>
                
                <View style={Styles.nameRow}>
                <Image
                source={item.profileImage}
                style={Styles.profileImage}
                resizeMode="cover"
              />
                  <Text style={Styles.profileName}>{item.name}</Text>
                  <TouchableOpacity style={Styles.followButton}>
                    <Text style={Styles.followText}>Follow</Text>
                  </TouchableOpacity>
                </View>
                {item.description && (
                  <View style={Styles.descriptionContainer}>
                    <Text style={Styles.description} numberOfLines={expanded ? undefined : 1}>
                      {item.description}
                    </Text>
                    {!expanded && (
                      <TouchableOpacity onPress={() => setExpanded(true)}>
                        <Text style={Styles.moreButton}>More</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                )}
              </View>
            </View>
          </View>

          <View style={Styles.rightSection}>
            <TouchableOpacity
              style={Styles.actionButton}
              onPress={handleLike}
            >
              <View style={[Styles.iconContainer, liked && Styles.likedIcon]}>
                <Icon name="Icon" size={24} color={liked ? colors.white : colors.white} />
              </View>
              <Text style={Styles.actionCount}>{likeCount}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.actionButton}>
              <View style={Styles.iconContainer}>
                <Icon name="Chat-Round-Line" size={24} color={colors.white} />
              </View>
              <Text style={Styles.actionCount}>{item.comments || 49}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.actionButton}>
              <View style={Styles.iconContainer}>
                <Icon name="Icon-copy" size={24} color={colors.white} />
              </View>
              <Text style={Styles.actionCount}>{item.shares || 1023}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={Styles.actionButton}>
            <Image source={icons.more} style={{ width: 24, height: 24 }} tintColor={colors.white} />
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </View>
  );
};

export default StoryScreen;

