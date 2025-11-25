import React from 'react';
import { View, Text, Image, FlatList } from 'react-native';
import styles from './styles';
import colors from '../../constants/colors';
import Icon from '../../constants/icomoon/IcoMoon';

const MessengerCard = ({ data }) => {
  const renderMessengerItem = ({ item }) => (
    <View style={styles.messengerItem}>
      <Image source={item.avatar} style={styles.messengerAvatar} />
      <View style={styles.messengerInfo}>
        <Text style={styles.messengerName}>{item.name}</Text>
        <Text style={styles.messengerMessage} numberOfLines={1}>{item.message}</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Icon name="Vector" size={20} color={colors.white} />
        <Text style={styles.cardTitle}>Messenger</Text>
      </View>
      <FlatList
        data={data}
        renderItem={renderMessengerItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        style={styles.messengerList}
      />
    </View>
  );
};

export default MessengerCard;

