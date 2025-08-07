import React, {useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView, Alert} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import {QRInvitation} from '../types';

type HomeScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [showQRScanner, setShowQRScanner] = useState(false);

  const handleCreateQR = () => {
    Alert.alert('QR 초대 생성', 'QR 코드를 생성하여 채팅방에 초대할 수 있습니다.');
  };

  const handleScanQR = () => {
    setShowQRScanner(true);
  };

  const handleQRScanned = (data: string) => {
    try {
      const invitation: QRInvitation = JSON.parse(data);
      Alert.alert(
        '채팅방 참여',
        `${invitation.roomName} 채팅방에 참여하시겠습니까?`,
        [
          {text: '취소', style: 'cancel'},
          {text: '참여', onPress: () => navigation.navigate('Chat')},
        ]
      );
    } catch (error) {
      Alert.alert('오류', '유효하지 않은 QR 코드입니다.');
    }
    setShowQRScanner(false);
  };

  const dummyChats = [
    {
      id: '1',
      name: '김철수',
      lastMessage: '안녕하세요!',
      time: '오후 2:30',
      unread: 2,
    },
    {
      id: '2',
      name: '이영희',
      lastMessage: '네, 알겠습니다.',
      time: '오후 1:45',
      unread: 0,
    },
    {
      id: '3',
      name: '박민수',
      lastMessage: '감사합니다!',
      time: '오전 11:20',
      unread: 1,
    },
  ];

  return (
    <View className="flex-1 bg-background">
      <View className="px-6 pt-12 pb-6 bg-white border-b border-border">
        <Text className="text-2xl font-bold text-text">블록체인 메신저</Text>
        <Text className="text-sm text-textSecondary mt-1">
          안전하고 투명한 메시징
        </Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        {/* Quick Actions */}
        <View className="mb-8">
          <Text className="text-lg font-semibold text-text mb-4">빠른 액션</Text>
          <View className="flex-row space-x-4">
            <TouchableOpacity
              onPress={handleCreateQR}
              className="flex-1 bg-primary rounded-2xl p-4 items-center">
              <Text className="text-2xl mb-2">📱</Text>
              <Text className="text-white font-semibold text-center">
                QR 초대 생성
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleScanQR}
              className="flex-1 bg-surface rounded-2xl p-4 items-center border border-border">
              <Text className="text-2xl mb-2">📷</Text>
              <Text className="text-text font-semibold text-center">
                QR 스캔
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Chats */}
        <View>
          <Text className="text-lg font-semibold text-text mb-4">최근 채팅</Text>
          {dummyChats.map((chat) => (
            <TouchableOpacity
              key={chat.id}
              onPress={() => navigation.navigate('Chat')}
              className="flex-row items-center py-4 border-b border-border">
              <View className="w-12 h-12 bg-primary rounded-full items-center justify-center mr-4">
                <Text className="text-white font-semibold">
                  {chat.name.charAt(0)}
                </Text>
              </View>
              <View className="flex-1">
                <View className="flex-row justify-between items-center">
                  <Text className="font-semibold text-text">{chat.name}</Text>
                  <Text className="text-xs text-textSecondary">{chat.time}</Text>
                </View>
                <Text className="text-sm text-textSecondary mt-1">
                  {chat.lastMessage}
                </Text>
              </View>
              {chat.unread > 0 && (
                <View className="bg-primary rounded-full w-6 h-6 items-center justify-center ml-2">
                  <Text className="text-white text-xs font-semibold">
                    {chat.unread}
                  </Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* QR Scanner Modal would go here */}
    </View>
  );
};

export default HomeScreen;
