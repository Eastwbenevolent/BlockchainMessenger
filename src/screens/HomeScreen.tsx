import React, {useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import QRInviteCard from '../components/QRInviteCard';
import QRScannerSheet from '../components/QRScannerSheet';
import {QRInvitation} from '../types';

type HomeScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Home'>;

const HomeScreen: React.FC = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [showQRInvite, setShowQRInvite] = useState(false);
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleInviteSent = (invitation: QRInvitation) => {
    Alert.alert('초대 생성됨', 'QR 코드가 생성되었습니다.');
  };

  const handleQRScanned = (invitation: QRInvitation) => {
    // In a real app, this would call the /accept-invite endpoint
    Alert.alert('초대 수락됨', '채팅방에 성공적으로 참여했습니다.');
  };

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-6 py-4 border-b border-border">
          <Text className="text-2xl font-bold text-text">
            블록체인 메신저
          </Text>
          <Text className="text-textSecondary mt-1">
            안전하고 분산화된 메시징
          </Text>
        </View>

        {/* Quick Actions */}
        <View className="p-6 space-y-4">
          <View className="flex-row space-x-4">
            <TouchableOpacity
              onPress={() => setShowQRInvite(true)}
              className="flex-1 bg-primary rounded-2xl py-4 px-6">
              <Text className="text-white text-center font-semibold text-lg">
                QR 초대 생성
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={() => setShowQRScanner(true)}
              className="flex-1 bg-surface rounded-2xl py-4 px-6">
              <Text className="text-text text-center font-semibold text-lg">
                QR 스캔
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Chats */}
        <View className="px-6">
          <Text className="text-lg font-semibold text-text mb-4">
            최근 채팅
          </Text>
          
          <View className="space-y-3">
            {[1, 2, 3].map((i) => (
        <TouchableOpacity
                key={i}
                onPress={() => navigation.navigate('Chat', {
                  recipientAddress: `0x${i}234567890123456789012345678901234567890`,
                  recipientName: `사용자 ${i}`,
                })}
                className="bg-white rounded-2xl p-4 border border-border">
                <View className="flex-row items-center justify-between">
                  <View className="flex-1">
                    <Text className="text-text font-semibold text-lg">
                      사용자 {i}
          </Text>
                    <Text className="text-textSecondary text-sm mt-1">
                      마지막 메시지 내용...
            </Text>
          </View>
                  <View className="items-end">
                    <Text className="text-textSecondary text-xs">
                      오후 2:30
                    </Text>
                    <View className="bg-primary rounded-full w-5 h-5 items-center justify-center mt-1">
                      <Text className="text-white text-xs">1</Text>
                    </View>
                  </View>
            </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* QR Invite Modal */}
        {showQRInvite && (
          <QRInviteCard
            roomId="room_123"
            onClose={() => setShowQRInvite(false)}
            onInviteSent={handleInviteSent}
          />
        )}

        {/* QR Scanner Modal */}
        <QRScannerSheet
          isVisible={showQRScanner}
          onClose={() => setShowQRScanner(false)}
          onQRScanned={handleQRScanned}
        />
      </ScrollView>
    </View>
  );
};

export default HomeScreen;
