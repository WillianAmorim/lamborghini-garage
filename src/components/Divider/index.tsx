import React from 'react';
import { View } from 'react-native';

import { styles } from './style';

export function Divider() {
  return (
    <View style={styles.container}>
        <View style={styles.divider}></View>
    </View>
  );
}