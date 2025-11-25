import React from 'react';
import { View, Text, Image, FlatList } from 'react-native';
import styles from './styles';
import colors from '../../constants/colors';
import Icon from '../../constants/icomoon/IcoMoon';

const PaymentsCard = ({ data }) => {
  const renderPaymentItem = ({ item }) => (
    <View style={styles.paymentItem}>
      <Image source={item.icon} style={styles.paymentIcon} />
      <View style={styles.paymentInfo}>
        <Text style={styles.paymentName}>{item.name}</Text>
        <Text style={[styles.paymentAmount, item.amount.includes('+') && styles.paymentPositive]}>
          {item.amount}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="Bill" size={20} color={colors.white} />
        <Text style={styles.cardTitle}>Payments</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderPaymentItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        style={styles.paymentsList}
      />
    </View>
  );
};

export default PaymentsCard;

