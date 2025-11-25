import { StyleSheet, Dimensions } from 'react-native';
import colors from '../../constants/colors';

const { width, height } = Dimensions.get('window');

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.black,
  },
  backgroundImage: {
    position: 'absolute',
    width: width,
    height: height,
    top: 0,
    left: 0,
  },
 
  safeArea: {
    flex: 1,
    justifyContent: 'space-between',
  },
  
  topSection: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  progressBarContainer: {
    marginBottom: 16,
  },
  progressBarBackground: {
    width: '100%',
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: colors.white,
    borderRadius: 2,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  recommendedButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  recommendedText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
    marginRight: 6,
  },
  dropdownIcon: {
    color: colors.white,
    fontSize: 10,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeIcon: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '300',
  },

  // Bottom Section
  bottomSection: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingBottom: 20,
    justifyContent: 'space-between',
  },
  leftSection: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  profileContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: 10,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
   
    marginRight: 12,
  },
  profileInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  profileName: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
    marginRight: 12,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  followText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: '600',
  },
  descriptionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  description: {
    color: colors.white,
    fontSize: 13,
    lineHeight: 18,
    opacity: 0.9,
    flex: 1,
  },
  moreButton: {
    color: '#FF3B30',
    fontSize: 13,
    fontWeight: '600',
    marginLeft: 4,
  },

  // Right Section - Action Buttons
  rightSection: {
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginLeft: 12,
    paddingBottom: 10,
  },
  actionButton: {
    alignItems: 'center',
    marginBottom: 24,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  likedIcon: {
    backgroundColor: 'rgba(255, 59, 48, 0.3)',
  },
  actionIcon: {
    fontSize: 24,
  },
  actionCount: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});

