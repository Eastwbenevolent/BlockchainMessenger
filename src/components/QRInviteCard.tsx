import React, {useState} from 'react';
import {View, Text, TouchableOpacity, Alert, Modal} from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import {QRInvitation} from '../types';

interface QRInviteCardProps {
  roomId: string;
  onClose: () => void;
  onInviteSent: (invitation: QRInvitation) => void;
}

const QRInviteCard: React.FC<QRInviteCardProps> = ({
  roomId,
  onClose,
  onInviteSent,
}) => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [qrData, setQrData] = useState<QRInvitation | null>(null);

  const generateInvitation = () => {
    const invitation: QRInvitation = {
      token: Math.random().toString(36).substring(2, 15),
      matrixUserId: `user_${Date.now()}`,
      roomId: roomId,
      expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
    };

    setQrData(invitation);
    setIsModalVisible(true);
    onInviteSent(invitation);
  };

  const copyToClipboard = () => {
    if (qrData) {
      // In a real app, you would use Clipboard API
      Alert.alert('복사됨', 'QR 코드 데이터가 클립보드에 복사되었습니다.');
    }
  };

  return (
    <View className="bg-white rounded-3xl p-6 mx-4 mb-4 shadow-sm">
      <Text className="text-xl font-semibold text-text mb-2">
        QR 초대 생성
      </Text>
      <Text className="text-textSecondary mb-6">
        채팅방에 초대할 QR 코드를 생성합니다
      </Text>

      <TouchableOpacity
        onPress={generateInvitation}
        className="bg-primary rounded-2xl py-4 px-6 mb-4">
        <Text className="text-white text-center font-semibold text-lg">
          QR 코드 생성하기
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onClose}
        className="bg-surface rounded-2xl py-4 px-6">
        <Text className="text-textSecondary text-center font-medium">
          취소
        </Text>
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsModalVisible(false)}>
        <View className="flex-1 bg-black bg-opacity-50 justify-center items-center">
          <View className="bg-white rounded-3xl p-6 mx-4 w-80">
            <Text className="text-xl font-semibold text-text mb-4 text-center">
              QR 초대 코드
            </Text>
            
            {qrData && (
              <View className="items-center mb-6">
                <View className="bg-white p-4 rounded-2xl mb-4">
                  <QRCode
                    value={JSON.stringify(qrData)}
                    size={200}
                    color="#000000"
                    backgroundColor="#FFFFFF"
                  />
                </View>
                <Text className="text-textSecondary text-center text-sm">
                  이 QR 코드를 스캔하여 채팅방에 참여하세요
                </Text>
              </View>
            )}

            <View className="flex-row space-x-3">
              <TouchableOpacity
                onPress={copyToClipboard}
                className="flex-1 bg-primary rounded-2xl py-4">
                <Text className="text-white text-center font-semibold">
                  복사
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={() => setIsModalVisible(false)}
                className="flex-1 bg-surface rounded-2xl py-4">
                <Text className="text-textSecondary text-center font-medium">
                  닫기
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default QRInviteCard;
