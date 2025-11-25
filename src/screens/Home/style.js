import { StyleSheet } from 'react-native';
import Colors from '../../constants/colors';

const Styles = StyleSheet.create({
  container: {
    flex: 1,  
    backgroundColor: Colors.background,
  },
  cardsScrollView: {
    flexGrow: 0,
  },
  cardsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  mainContent: {
    flex: 1,
  },
  gridContainer: {
    padding: 14,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 14,
    gap: 10,
  },
  scannerContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -18}, { translateY: -32 }],
    zIndex: 10,
    width: 68,
    height: 64,
    backgroundColor: Colors.background,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  scanner: {
    width: 38,
    height: 34,
    // backgroundColor: '#FFFFFF',
    backgroundColor: Colors.background,
    paddingRight: 16,
    paddingBottom: 14,
    paddingLeft: 16,
    opacity: 1,
  },
  postContainer: {
    paddingHorizontal: 16,
    gap: 16,
  },
});

export default Styles;