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
  messengerList: {
    flex: 1,
  },
  messengerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  messengerAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 10,
  },
  messengerInfo: {
    flex: 1,
  },
  messengerName: {
    color: colors.white,
    fontSize: typography.size.small,
    fontWeight: typography.weight.medium,
    marginBottom: 2,
  },
  messengerMessage: {
    color: colors.textSecondary,
    fontSize: 10,
    fontWeight: typography.weight.regular,
  },
});

export default styles;

