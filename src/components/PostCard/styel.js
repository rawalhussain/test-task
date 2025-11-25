import { StyleSheet } from 'react-native';
import colors from '../../constants/colors';
import { typography } from '../../constants/typography';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    marginBottom: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#222031',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: typography.size.medium,
    fontWeight: typography.weight.regular,
    color: colors.white,
  },
  date: {
    fontSize: typography.size.small,
    color: colors.textSecondary,
    marginTop: 2,
  },
  moreIcon: {
    fontSize: 24,
    color: colors.white,
  },
  postImageContainer: {
    marginHorizontal: 12,
    overflow: 'hidden',
  },
  postImage: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
    borderRadius: 12,
  },
  description: {
    padding: 12,
    fontSize: 14,
    color: '#B8B8B8',
    lineHeight: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
    gap: 6,
  },
  statText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  earningsContainer: {
    marginLeft: 'auto',
    backgroundColor: '#2d2e4a',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default styles;

