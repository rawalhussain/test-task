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
  paymentsList: {
    flex: 1,
  },
  paymentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  paymentIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  paymentInfo: {
    flex: 1,
  },
  paymentName: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.regular,
    marginBottom: 2,
  },
  paymentAmount: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
  },
  paymentPositive: {
    color: colors.success,
  },
});

export default styles;

