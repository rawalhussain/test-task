import { StyleSheet } from 'react-native';

const HEADER_HEIGHT = 272;
const ICON_BUTTON_SIZE = 40;
const ICON_SIZE = 20;
const HEADER_PADDING = 20;
const HEADER_TOP = 50;

const styles = StyleSheet.create({
  container: {
    height: HEADER_HEIGHT,
    width: '100%',
    position: 'relative',
  },
  backgroundImage: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  backButton: {
    position: 'absolute',
    top: HEADER_TOP,
    left: HEADER_PADDING,
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    borderRadius: ICON_BUTTON_SIZE / 2,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  rightIconsContainer: {
    position: 'absolute',
    top: HEADER_TOP,
    right: HEADER_PADDING,
    flexDirection: 'row',
    zIndex: 10,
  },
  iconButton: {
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    borderRadius: ICON_BUTTON_SIZE / 2,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconButtonSpacing: {
    marginLeft: 10,
  },
  iconImage: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    tintColor: '#FFFFFF',
  },
});

export default styles;

