import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Alert, Switch} from 'react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import DIDToggleSwitch from '../components/DIDToggleSwitch';
import { useNavigation } from '@react-navigation/native';

type SettingsScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Settings'>;

const SettingsScreen: React.FC = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const handleDIDToggle = (newIsAnonymous: boolean) => {
    setIsAnonymous(newIsAnonymous);
    Alert.alert(
      'DID 모드 변경',
      newIsAnonymous 
        ? '익명 모드로 변경되었습니다. 메시지가 DID로 서명됩니다.'
        : '실명 모드로 변경되었습니다. VC가 발급됩니다.',
      [{text: '확인', style: 'default'}]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      '로그아웃',
      '정말 로그아웃하시겠습니까?',
      [
        {text: '취소', style: 'cancel'},
        {text: '로그아웃', style: 'destructive', onPress: () => {
          // Handle logout logic
          Alert.alert('로그아웃됨', '성공적으로 로그아웃되었습니다.');
        }},
      ]
    );
  };

  const SettingItem = ({title, subtitle, onPress, rightElement}: {
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
  }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={!onPress}
      className="bg-white border-b border-border px-6 py-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-1">
          <Text className="text-text font-medium text-lg">
            {title}
          </Text>
          {subtitle && (
            <Text className="text-textSecondary text-sm mt-1">
              {subtitle}
            </Text>
          )}
        </View>
        {rightElement}
      </View>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        {/* Header */}
        <View className="bg-white px-6 py-4 border-b border-border">
          <Text className="text-2xl font-bold text-text">
            설정
          </Text>
          <Text className="text-textSecondary mt-1">
            앱 설정 및 개인정보 관리
          </Text>
        </View>

        {/* DID Mode Toggle */}
        <View className="mt-6">
          <DIDToggleSwitch
            isAnonymous={isAnonymous}
            onToggle={handleDIDToggle}
          />
        </View>

        {/* General Settings */}
        <View className="mt-6">
          <Text className="text-lg font-semibold text-text px-6 mb-2">
            일반 설정
          </Text>
          
          <View className="bg-white rounded-3xl mx-4 overflow-hidden">
            <SettingItem
              title="알림"
              subtitle="푸시 알림 설정"
              rightElement={
                <Switch
                  value={notificationsEnabled}
                  onValueChange={setNotificationsEnabled}
                  trackColor={{false: '#E5E7EB', true: '#3182F6'}}
                  thumbColor="#FFFFFF"
                />
              }
            />
            
            <SettingItem
              title="다크 모드"
              subtitle="어두운 테마 사용"
              rightElement={
                <Switch
                  value={darkModeEnabled}
                  onValueChange={setDarkModeEnabled}
                  trackColor={{false: '#E5E7EB', true: '#3182F6'}}
                  thumbColor="#FFFFFF"
                />
              }
            />
            
            <SettingItem
              title="언어"
              subtitle="한국어"
              onPress={() => Alert.alert('언어 설정', '언어 설정 기능')}
            />
          </View>
        </View>

        {/* Privacy & Security */}
        <View className="mt-6">
          <Text className="text-lg font-semibold text-text px-6 mb-2">
            개인정보 및 보안
          </Text>
          
          <View className="bg-white rounded-3xl mx-4 overflow-hidden">
            <SettingItem
              title="개인정보 처리방침"
              onPress={() => Alert.alert('개인정보 처리방침', '개인정보 처리방침 내용')}
            />
            
            <SettingItem
              title="이용약관"
              onPress={() => Alert.alert('이용약관', '이용약관 내용')}
            />
            
            <SettingItem
              title="지갑 백업"
              subtitle="개인키 및 VC 백업"
              onPress={() => Alert.alert('백업', '지갑 백업 기능')}
            />
            
            <SettingItem
              title="개인정보 삭제"
              subtitle="모든 데이터 삭제"
              onPress={() => Alert.alert('삭제', '개인정보 삭제 기능')}
            />
          </View>
        </View>

        {/* About */}
        <View className="mt-6">
          <Text className="text-lg font-semibold text-text px-6 mb-2">
            정보
          </Text>
          
          <View className="bg-white rounded-3xl mx-4 overflow-hidden">
            <SettingItem
              title="앱 버전"
              subtitle="1.0.0"
            />
            
            <SettingItem
              title="개발자 정보"
              onPress={() => Alert.alert('개발자', '개발자 정보')}
            />
            
            <SettingItem
              title="피드백 보내기"
              onPress={() => Alert.alert('피드백', '피드백 보내기 기능')}
            />
          </View>
        </View>

        {/* Logout */}
        <View className="mt-8 mb-8">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error rounded-3xl mx-4 py-4">
            <Text className="text-white text-center font-semibold text-lg">
              로그아웃
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
