import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert, Modal, StyleSheet} from 'react-native';
import {QRInvitation} from '../types';

interface QRScannerSheetProps {
  isVisible: boolean;
  onClose: () => void;
  onQRScanned: (invitation: QRInvitation) => void;
}

const QRScannerSheet: React.FC<QRScannerSheetProps> = ({
  isVisible,
  onClose,
  onQRScanned,
}) => {
  const handleMockQRScan = () => {
    // Mock QR code data for demonstration
    const mockQRData: QRInvitation = {
      roomId: 'mock-room-123',
      roomName: '테스트 채팅방',
      inviterAddress: '0x1234...5678',
      timestamp: Date.now(),
      expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours from now
    };
    
    Alert.alert(
      'QR 스캔 완료',
      `${mockQRData.roomName} 채팅방에 참여하시겠습니까?`,
      [
        {text: '취소', style: 'cancel'},
        {
          text: '참여',
          onPress: () => {
            onQRScanned(mockQRData);
            onClose();
          },
        },
      ]
    );
  };

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>QR 코드 스캐너</Text>
          <Text style={styles.subtitle}>
            QR 코드를 스캔하여 채팅방에 참여하세요
          </Text>
          
          <View style={styles.scannerFrame}>
            <Text style={styles.scannerText}>📷</Text>
            <Text style={styles.scannerText}>QR 스캐너 시뮬레이션</Text>
          </View>
          
          <TouchableOpacity
            onPress={handleMockQRScan}
            style={styles.scanButton}>
            <Text style={styles.scanButtonText}>QR 코드 스캔 시뮬레이션</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            onPress={onClose}
            style={styles.cancelButton}>
            <Text style={styles.cancelButtonText}>취소</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    marginHorizontal: 24,
    alignItems: 'center',
    maxWidth: 400,
    width: '100%',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 24,
  },
  scannerFrame: {
    width: 200,
    height: 200,
    borderWidth: 2,
    borderColor: '#3182F6',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#F8F9FA',
  },
  scannerText: {
    fontSize: 48,
    marginBottom: 8,
  },
  scanButton: {
    backgroundColor: '#3182F6',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 16,
    width: '100%',
  },
  scanButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  cancelButton: {
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 24,
    width: '100%',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  cancelButtonText: {
    color: '#6B7280',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default QRScannerSheet;
