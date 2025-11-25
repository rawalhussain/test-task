import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';
import { typography } from '../../constants/typography';

export const PROFILE_IMAGE_SIZE = 100;
export const BUTTON_HEIGHT = 44;
export const ICON_SIZE = 20;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#16172e',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    marginTop: -60,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
  },
  profileImageContainer: {
    marginTop: -50,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  profileImage: {
    width: PROFILE_IMAGE_SIZE,
    height: PROFILE_IMAGE_SIZE,
    borderRadius: PROFILE_IMAGE_SIZE / 2,
    borderWidth: 5,
    borderColor: '#16172e',
  },
  name: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 20,
    fontWeight: '400',
  },
  actionButtonsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    height: BUTTON_HEIGHT,
    paddingHorizontal: 20,
    borderRadius: 12,
    gap: 8,
  },
  unfollowButton: {
    backgroundColor: '#2d2e4a',
  },
  messageButton: {
    backgroundColor: '#d94c51',
  },
  buttonIcon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    tintColor: '#FFFFFF',
  },
  buttonText: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.semiBold,
  },
  dollarButton: {
    width: BUTTON_HEIGHT,
    height: BUTTON_HEIGHT,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2A2B3D',
  },
  dollarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  earningsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    paddingVertical: 20,
    marginTop: 0,
    marginBottom: 6,
  },
  earningItem: {
    alignItems: 'center',
    flex: 1,
  },
  earningLabel: {
    fontSize: typography.size.small,
    color: colors.textSecondary,
    marginBottom: 10,
    textAlign: 'center',
    fontWeight: typography.weight.regular,
  },
  earningValue: {
    fontSize: typography.size.large,
    fontWeight: typography.weight.semiBold,
    color: colors.white,
  },
  socialStatsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '92%',
    backgroundColor: '#1C1D2E',
    borderRadius: 22,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#2A2B3D',
  },
  socialStatItem: {
    alignItems: 'center',
    flex: 1,
  },
  socialStatValue: {
    fontSize: typography.size.medium,
    fontWeight: typography.weight.semiBold,
    color: colors.white,
    marginBottom: 6,
  },
  socialStatLabel: {
    fontSize: typography.size.small,
    fontWeight: typography.weight.regular,
    color: '#8E8E93',
  },
  statDivider: {
    width: 1,
    height: '80%',
    backgroundColor: '#2A2B3D',
    alignSelf: 'center',
  },
});

export default styles;

