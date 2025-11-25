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
    borderWidth: 1,
    borderColor: colors.border,
    paddingTop: 6,
    paddingRight: 6,
    // paddingBottom: 12,
    paddingLeft: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  cardTitle: {
    color: colors.white,
    fontSize: typography.size.medium,
    fontWeight: typography.weight.medium,
  },
  exchangeList: {
    flex: 1,
  },
  exchangeItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  exchangeLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  exchangeIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  exchangeName: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.regular,
    marginBottom: 2,
  },
  exchangeSymbol: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: typography.weight.regular,
  },
  exchangeRight: {
    alignItems: 'flex-end',
  },
  exchangePrice: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
    marginBottom: 2,
  },
  exchangeChangeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  exchangeChange: {
    fontSize: 10,
    fontWeight: typography.weight.regular,
  },
});

export default styles;

