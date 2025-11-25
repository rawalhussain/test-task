import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, Modal } from 'react-native';
import { icons } from '../../constants/icons';
import styles from './styles';
import Icon from '../../constants/icomoon/IcoMoon';
import colors from '../../constants/colors';

const FilterDropdown = ({ selectedFilter, onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const filterOptions = [
    { id: 'recommended', label: 'Recommended', icon: Icon['Leading-Icon'] },
    { id: 'trending', label: 'Trending', icon: Icon['trending'] },
    { id: 'following', label: 'People I follow', icon: Icon['Leading-Icon-copy-'] },
    { id: 'nearme', label: 'Near me', icon: Icon['location'] },
  ];

  const handleSelectFilter = (filterId) => {
    onFilterChange(filterId);
    setIsOpen(false);
  };

  const currentFilter = filterOptions.find(f => f.id === selectedFilter);

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.header}
        onPress={() => setIsOpen(!isOpen)}
        activeOpacity={0.7}
      >
        <Text style={styles.headerText}>{currentFilter?.label || 'Recommended'}</Text>
        <Image 
          source={icons.arrowdown} 
          style={[styles.dropdownIcon, isOpen && styles.dropdownIconRotated]} 
        />
      </TouchableOpacity>

      <Modal
        visible={isOpen}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View style={styles.dropdownMenu}>
            {filterOptions.map((option, index) => (
              <TouchableOpacity
                key={option.id}
                style={[
                  styles.menuItem,
                  index === filterOptions.length - 1 && styles.menuItemLast
                ]}
                onPress={() => handleSelectFilter(option.id)}
                activeOpacity={0.7}
              >
                <View style={styles.menuItemLeft}>
                  <Icon name={option.icon} size={24} color={colors.white} />
                  <Text style={styles.menuText}>{option.label}</Text>
                </View>
                {selectedFilter === option.id && (
                  <Image source={icons.check} style={styles.checkIcon} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

export default FilterDropdown;
