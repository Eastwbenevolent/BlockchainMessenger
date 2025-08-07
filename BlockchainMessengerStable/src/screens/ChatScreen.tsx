import React, {useState, useRef, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import {Message} from '../types';

type ChatScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Chat'>;

const ChatScreen = () => {
  const navigation = useNavigation<ChatScreenNavigationProp>();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: '0x1234...5678',
      receiver: 'me',
      content: '안녕하세요! 블록체인 메신저입니다.',
      timestamp: Date.now() - 60000,
      isVerified: true,
    },
    {
      id: '2',
      sender: 'me',
      receiver: '0x1234...5678',
      content: '안녕하세요! 반갑습니다.',
      timestamp: Date.now() - 30000,
      isVerified: true,
    },
  ]);
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        sender: 'me',
        receiver: '0x1234...5678',
        content: inputText.trim(),
        timestamp: Date.now(),
        isVerified: true,
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  const renderMessage = ({item}: {item: Message}) => {
    const isMyMessage = item.sender === 'me';
    return (
      <View
        className={`flex-row mb-4 ${isMyMessage ? 'justify-end' : 'justify-start'}`}>
        <View
          className={`max-w-[70%] px-4 py-3 rounded-2xl ${
            isMyMessage
              ? 'bg-primary rounded-br-md'
              : 'bg-surface rounded-bl-md'
          }`}>
          <Text
            className={`text-sm ${
              isMyMessage ? 'text-white' : 'text-text'
            }`}>
            {item.content}
          </Text>
          <View className="flex-row items-center mt-2">
            <Text
              className={`text-xs ${
                isMyMessage ? 'text-blue-100' : 'text-textSecondary'
              }`}>
              {new Date(item.timestamp).toLocaleTimeString('ko-KR', {
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
            {item.isVerified && (
              <Text className="text-xs text-success ml-2">✓ 검증됨</Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 pt-12 pb-4 bg-white border-b border-border">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-2xl">←</Text>
          </TouchableOpacity>
          <View className="flex-1 ml-4">
            <Text className="text-lg font-semibold text-text">김철수</Text>
            <Text className="text-xs text-textSecondary">온라인</Text>
          </View>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        className="flex-1 px-6 pt-4"
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        onLayout={() => flatListRef.current?.scrollToEnd()}
      />

      {/* Input */}
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="px-6 pb-6 pt-4 bg-white border-t border-border">
        <View className="flex-row items-center space-x-3">
          <TextInput
            value={inputText}
            onChangeText={setInputText}
            placeholder="메시지를 입력하세요..."
            className="flex-1 bg-surface rounded-2xl px-4 py-3 text-text"
            multiline
            maxLength={500}
          />
          <TouchableOpacity
            onPress={sendMessage}
            disabled={!inputText.trim()}
            className={`w-12 h-12 rounded-full items-center justify-center ${
              inputText.trim() ? 'bg-primary' : 'bg-border'
            }`}>
            <Text className="text-white text-lg">→</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
};

export default ChatScreen;
