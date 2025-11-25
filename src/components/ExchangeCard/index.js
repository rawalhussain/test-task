import React from 'react';
import { View, Text, Image, FlatList } from 'react-native';
import styles from './styles';
import colors from '../../constants/colors';
import Icon from '../../constants/icomoon/IcoMoon';


const ExchangeCard = ({ data }) => {
  const renderExchangeItem = ({ item }) => (
    <View style={styles.exchangeItem}>
      <View style={styles.exchangeLeft}>
        <Image source={item.icon} style={styles.exchangeIcon} />
        <View>
          <Text style={styles.exchangeName}>{item.name}</Text>
          <Text style={styles.exchangeSymbol}>{item.symbol}</Text>
        </View>
      </View>
      <View style={styles.exchangeRight}>
        <Text style={styles.exchangePrice}>{item.price}</Text>
        <View style={styles.exchangeChangeContainer}>
          <Icon 
            name={item.isUp ? 'trending-up' : 'trending-down'} 
            size={10} 
            color={item.isUp ? colors.success : colors.error} 
          />
          <Text style={[styles.exchangeChange, { color: item.isUp ? colors.success : colors.error }]}>
            {item.change}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="Graph" size={20} color={colors.white} />
        <Text style={styles.cardTitle}>Exchange</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderExchangeItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        style={styles.exchangeList}
      />
    </View>
  );
};

export default ExchangeCard;

