import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const BottomNav = ({ icon, color, size }) => {
  return (
    <View style={styles.container}>
      <Text style={[styles.icon, { color, fontSize: size }]}>
        {icon}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    textAlign: 'center',
  },
});

export default BottomNav; 