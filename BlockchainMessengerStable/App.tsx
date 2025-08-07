/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>블록체인 메신저</Text>
      <Text style={styles.subtitle}>안전하고 투명한 메시징</Text>
      <View style={styles.featureList}>
        <Text style={styles.feature}>✓ QR 기반 초대 시스템</Text>
        <Text style={styles.feature}>✓ 검증 가능한 자격증명서</Text>
        <Text style={styles.feature}>✓ DID 익명/실명 모드</Text>
        <Text style={styles.feature}>✓ 메시지 서명 검증</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    marginBottom: 40,
  },
  featureList: {
    alignItems: 'flex-start',
  },
  feature: {
    fontSize: 16,
    color: '#3182F6',
    marginBottom: 8,
  },
});

export default App;
