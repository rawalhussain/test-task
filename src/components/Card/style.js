import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';
import { typography } from '../../constants/typography';

const Styles = StyleSheet.create({
  card: {
    width: 101,
    height: 180,
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: colors.background,
    marginRight: 16,
  },
  cardSelected: {
    borderWidth: 3,
    borderColor: '#7B3FE4',
  },
  mainImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  bottomOverlay: {
    position: 'absolute',
    bottom: 10,
    left: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  profileImage: {
    width: 16,
    height: 16,
    borderRadius: 16,
    // borderWidth: 2,
  },
  name: {
    fontSize: typography.size.small,
    lineHeight: typography.lineHeight.small,
    color: colors.white,
    fontWeight: typography.weight.medium,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
    maxWidth: 60,
    // backgroundColor: 'red',
  },
});

export default Styles;

