import React from 'react';
import {View, Text, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import {Message} from '../types';

interface MessageSignatureIndicatorProps {
  message: Message;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const MessageSignatureIndicator: React.FC<MessageSignatureIndicatorProps> = ({
  message,
  onPress,
  size = 'small',
}) => {
  const isVerified = message.isVerified && message.signature;

  const getSizeStyle = () => {
    switch (size) {
      case 'small':
        return styles.small;
      case 'large':
        return styles.large;
      default:
        return styles.medium;
    }
  };

  const handlePress = () => {
    if (isVerified) {
      Alert.alert(
        '검증된 메시지',
        '이 메시지는 VC로 검증되었습니다.',
        [{text: '확인', style: 'default'}]
      );
    }
    onPress?.();
  };

  if (!isVerified) {
    return null;
  }

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[styles.container, getSizeStyle()]}>
      <View style={styles.iconContainer}>
        <Text style={styles.iconText}>🔒</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: {
    width: 16,
    height: 16,
  },
  medium: {
    width: 20,
    height: 20,
  },
  large: {
    width: 24,
    height: 24,
  },
  iconContainer: {
    backgroundColor: '#3182F6',
    borderRadius: 12,
    padding: 4,
  },
  iconText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
});

export default MessageSignatureIndicator;
