import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';
import { typography } from '../../constants/typography';
import { spacing } from '../../constants/spacing';

const styles = StyleSheet.create({
  card: {
    width: 190,
    height: 174,    
    backgroundColor: colors.secondary,
    borderRadius: 20,
    borderWidth: 1.05,  
    borderColor: colors.border,
    paddingTop: 6,
    paddingRight: 6,
    // paddingBottom: 12,
    paddingLeft: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  cardTitle: {
    color: colors.white,
    fontSize: typography.size.medium,
    fontWeight: typography.weight.medium,
  },
  walletContent: {
    flex: 1,
    marginTop: 28,
    justifyContent: 'space-between',
  },
  walletLabel: {
    color: colors.white,
    fontSize: 10,
    fontWeight: typography.weight.regular,
    marginBottom: 4,
  },
  walletAmount: {
    color: colors.white,
    fontSize: 24,
    fontWeight: typography.weight.bold,
    marginBottom: 2,
  },
  walletChange: {
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  walletChangeText: {
    color: colors.success,
    fontSize: 10,
    fontWeight: typography.weight.regular,
  },
  qrCodeContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  qrCode: {
    width: 60,
    height: 60,
    resizeMode: 'contain',
  },
});

export default styles;

