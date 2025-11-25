import React from 'react';
import { View, Text, Image } from 'react-native';
import styles from './styles';
import colors from '../../constants/colors';
import Icon from '../../constants/icomoon/IcoMoon';


const WalletCard = ({ totalAmount, changeAmount, changePercent, qrIcon }) => {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="shape-11" size={20} color={colors.white} />
        <Text style={styles.cardTitle}>Wallet</Text>
      </View>
      <View style={styles.walletContent}>
        <Text style={styles.walletLabel}>Total amount</Text>
        <Text style={styles.walletAmount}>{totalAmount}</Text>
        <View style={styles.walletChange}>
          {/* <Icon name="trending-up" size={12} color={colors.success} /> */}
          <Text style={styles.walletChangeText}>{changeAmount} · {changePercent}</Text>
        </View>
        <View style={styles.qrCodeContainer}>
          <Image source={qrIcon} style={styles.qrCode} />
        </View>
      </View>
    </View>
  );
};

export default WalletCard;

