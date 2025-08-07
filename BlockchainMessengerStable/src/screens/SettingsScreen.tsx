import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Switch, Alert} from 'react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import { useNavigation } from '@react-navigation/native';

type SettingsScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Settings'>;

const SettingsScreen = () => {
  const navigation = useNavigation<SettingsScreenNavigationProp>();
  const [isAnonymousMode, setIsAnonymousMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const handleDIDToggle = (value: boolean) => {
    setIsAnonymousMode(value);
    Alert.alert(
      'DID 모드 변경',
      value ? '익명 모드로 전환되었습니다.' : '실명 모드로 전환되었습니다.'
    );
  };

  const settingsSections = [
    {
      title: '일반',
      items: [
        {
          title: '알림',
          type: 'switch',
          value: notificationsEnabled,
          onValueChange: setNotificationsEnabled,
        },
        {
          title: '생체인증',
          type: 'switch',
          value: biometricEnabled,
          onValueChange: setBiometricEnabled,
        },
      ],
    },
    {
      title: '개인정보 및 보안',
      items: [
        {
          title: 'DID 모드',
          subtitle: isAnonymousMode ? '익명 모드' : '실명 모드',
          type: 'switch',
          value: isAnonymousMode,
          onValueChange: handleDIDToggle,
        },
        {
          title: '개인정보 처리방침',
          type: 'link',
          onPress: () => Alert.alert('개인정보 처리방침', '개인정보 처리방침 내용'),
        },
        {
          title: '이용약관',
          type: 'link',
          onPress: () => Alert.alert('이용약관', '이용약관 내용'),
        },
      ],
    },
    {
      title: '앱 정보',
      items: [
        {
          title: '버전',
          subtitle: '1.0.0',
          type: 'info',
        },
        {
          title: '개발자 정보',
          type: 'link',
          onPress: () => Alert.alert('개발자 정보', '블록체인 메신저 개발팀'),
        },
      ],
    },
  ];

  const renderSettingItem = (item: any, index: number) => {
    return (
      <View
        key={index}
        className="flex-row items-center justify-between py-4 border-b border-border">
        <View className="flex-1">
          <Text className="text-text font-medium">{item.title}</Text>
          {item.subtitle && (
            <Text className="text-textSecondary text-sm mt-1">
              {item.subtitle}
            </Text>
          )}
        </View>
        {item.type === 'switch' && (
          <Switch
            value={item.value}
            onValueChange={item.onValueChange}
            trackColor={{false: '#E5E7EB', true: '#3182F6'}}
            thumbColor={item.value ? '#FFFFFF' : '#FFFFFF'}
          />
        )}
        {item.type === 'link' && (
          <Text className="text-primary text-sm">→</Text>
        )}
        {item.type === 'info' && (
          <Text className="text-textSecondary text-sm">{item.subtitle}</Text>
        )}
      </View>
    );
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 pt-12 pb-6 bg-white border-b border-border">
        <Text className="text-2xl font-bold text-text">설정</Text>
        <Text className="text-sm text-textSecondary mt-1">
          앱 설정을 관리하세요
        </Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} className="mb-8">
            <Text className="text-lg font-semibold text-text mb-4">
              {section.title}
            </Text>
            <View className="bg-white rounded-2xl border border-border overflow-hidden">
              {section.items.map((item, itemIndex) => (
                <TouchableOpacity
                  key={itemIndex}
                  onPress={item.onPress}
                  disabled={!item.onPress}
                  className="px-6">
                  {renderSettingItem(item, itemIndex)}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        {/* Logout Button */}
        <TouchableOpacity
          onPress={() => Alert.alert('로그아웃', '정말 로그아웃하시겠습니까?')}
          className="bg-error rounded-2xl py-4 items-center mb-8">
          <Text className="text-white font-semibold">로그아웃</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

export default SettingsScreen;
