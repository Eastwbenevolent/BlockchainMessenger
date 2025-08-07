import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

interface DIDToggleSwitchProps {
  isAnonymous: boolean;
  onToggle: (isAnonymous: boolean) => void;
  disabled?: boolean;
}

const DIDToggleSwitch: React.FC<DIDToggleSwitchProps> = ({
  isAnonymous,
  onToggle,
  disabled = false,
}) => {
  const handleToggle = () => {
    if (disabled) return;
    onToggle(!isAnonymous);
  };

  return (
    <View className="bg-white rounded-3xl p-6 mx-4 mb-4">
      <View className="flex-row items-center justify-between mb-4">
        <View>
          <Text className="text-lg font-semibold text-text mb-1">
            DID 모드
          </Text>
          <Text className="text-textSecondary text-sm">
            {isAnonymous ? '익명 모드' : '실명 모드'}
          </Text>
        </View>
        
        <TouchableOpacity
          onPress={handleToggle}
          disabled={disabled}
          activeOpacity={0.7}
          className={`w-12 h-6 rounded-full p-0.5 ${
            disabled ? 'opacity-50' : ''
          } ${isAnonymous ? 'bg-border' : 'bg-primary'}`}>
          <View
            className="w-5 h-5 bg-white rounded-full shadow-sm"
            style={{
              transform: [{translateX: isAnonymous ? 0 : 24}],
            }}
          />
        </TouchableOpacity>
      </View>

      <View className="bg-surface rounded-2xl p-4">
        <Text className="text-textSecondary text-sm leading-5">
          {isAnonymous
            ? '익명 모드에서는 DID를 사용하여 개인정보를 보호합니다. 메시지는 서명되지만 발신자 정보는 숨겨집니다.'
            : '실명 모드에서는 검증된 신원으로 메시지를 전송합니다. VC가 발급되어 신원이 검증됩니다.'}
        </Text>
      </View>
    </View>
  );
};

export default DIDToggleSwitch;
