import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {VerifiableCredential} from '../types';

interface VCVerificationBadgeProps {
  credential: VerifiableCredential;
  onPress?: () => void;
  size?: 'small' | 'medium' | 'large';
}

const VCVerificationBadge: React.FC<VCVerificationBadgeProps> = ({
  credential,
  onPress,
  size = 'medium',
}) => {
  const getStatusColor = () => {
    if (credential.isVerified) {
      return styles.verified;
    }
    return styles.failed;
  };

  const getStatusText = () => {
    if (credential.isVerified) {
      return '검증됨';
    }
    return '검증 실패';
  };

  const getStatusIcon = () => {
    if (credential.isVerified) {
      return '✅';
    }
    return '⚠️';
  };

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

  const BadgeContent = () => (
    <View style={[styles.badge, getStatusColor(), getSizeStyle()]}>
      <Text style={styles.badgeIcon}>
        {getStatusIcon()}
      </Text>
      <Text style={styles.badgeText}>
        {getStatusText()}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <BadgeContent />
      </TouchableOpacity>
    );
  }

  return <BadgeContent />;
};

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
  },
  verified: {
    backgroundColor: '#10B981',
  },
  failed: {
    backgroundColor: '#EF4444',
  },
  small: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  medium: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  large: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  badgeIcon: {
    color: '#FFFFFF',
    fontWeight: '500',
    marginRight: 4,
  },
  badgeText: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
});

export default VCVerificationBadge;
