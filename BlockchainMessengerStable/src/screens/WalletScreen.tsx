import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Alert} from 'react-native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import {VCWalletItem, VerifiableCredential} from '../types';
import {useNavigation} from '@react-navigation/native';

type WalletScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Wallet'>;

const WalletScreen = () => {
  const navigation = useNavigation<WalletScreenNavigationProp>();
  const [selectedVC, setSelectedVC] = useState<VerifiableCredential | null>(null);

  const dummyVCs: VCWalletItem[] = [
    {
      id: '1',
      type: '학력증명서',
      issuer: '서울대학교',
      issuedDate: '2024-01-15',
      isVerified: true,
      credential: {
        id: 'vc-1',
        type: ['VerifiableCredential', 'EducationalCredential'],
        issuer: 'did:example:seoul-university',
        issuanceDate: '2024-01-15T00:00:00Z',
        credentialSubject: {
          id: 'did:example:user123',
          name: '김철수',
          degree: '컴퓨터공학 학사',
          graduationYear: '2024',
        },
        proof: {
          type: 'Ed25519Signature2020',
          created: '2024-01-15T00:00:00Z',
          verificationMethod: 'did:example:seoul-university#key-1',
          proofPurpose: 'assertionMethod',
          proofValue: 'z58D...',
        },
        isVerified: true,
      },
    },
    {
      id: '2',
      type: '자격증',
      issuer: '정보통신산업진흥원',
      issuedDate: '2024-03-20',
      isVerified: true,
      credential: {
        id: 'vc-2',
        type: ['VerifiableCredential', 'ProfessionalCredential'],
        issuer: 'did:example:nipa',
        issuanceDate: '2024-03-20T00:00:00Z',
        credentialSubject: {
          id: 'did:example:user123',
          name: '김철수',
          certification: '정보처리기사',
          issueDate: '2024-03-20',
        },
        proof: {
          type: 'Ed25519Signature2020',
          created: '2024-03-20T00:00:00Z',
          verificationMethod: 'did:example:nipa#key-1',
          proofPurpose: 'assertionMethod',
          proofValue: 'z58D...',
        },
        isVerified: true,
      },
    },
  ];

  const handleVCSelect = (vc: VerifiableCredential) => {
    setSelectedVC(vc);
  };

  const renderVCItem = ({item}: {item: VCWalletItem}) => (
    <TouchableOpacity
      onPress={() => handleVCSelect(item.credential)}
      className="bg-white rounded-2xl p-4 mb-4 border border-border">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-lg font-semibold text-text">{item.type}</Text>
        <View className="flex-row items-center">
          {item.isVerified ? (
            <Text className="text-success text-sm font-semibold">✓ 검증됨</Text>
          ) : (
            <Text className="text-error text-sm font-semibold">✗ 검증 실패</Text>
          )}
        </View>
      </View>
      <Text className="text-sm text-textSecondary mb-2">
        발급기관: {item.issuer}
      </Text>
      <Text className="text-sm text-textSecondary">
        발급일: {item.issuedDate}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-background">
      {/* Header */}
      <View className="px-6 pt-12 pb-6 bg-white border-b border-border">
        <Text className="text-2xl font-bold text-text">VC 지갑</Text>
        <Text className="text-sm text-textSecondary mt-1">
          검증 가능한 자격증명서
        </Text>
      </View>

      <ScrollView className="flex-1 px-6 pt-6">
        {/* Stats */}
        <View className="bg-white rounded-2xl p-6 mb-6 border border-border">
          <View className="flex-row justify-between items-center">
            <View>
              <Text className="text-2xl font-bold text-text">
                {dummyVCs.length}
              </Text>
              <Text className="text-sm text-textSecondary">총 자격증명서</Text>
            </View>
            <View>
              <Text className="text-2xl font-bold text-success">
                {dummyVCs.filter(vc => vc.isVerified).length}
              </Text>
              <Text className="text-sm text-textSecondary">검증 완료</Text>
            </View>
            <View>
              <Text className="text-2xl font-bold text-warning">
                {dummyVCs.filter(vc => !vc.isVerified).length}
              </Text>
              <Text className="text-sm text-textSecondary">검증 대기</Text>
            </View>
          </View>
        </View>

        {/* VC List */}
        <View>
          <Text className="text-lg font-semibold text-text mb-4">
            자격증명서 목록
          </Text>
          {dummyVCs.map((vc) => (
            <View key={vc.id} className="mb-4">
              {renderVCItem({item: vc})}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* VC Details Modal */}
      {selectedVC && (
        <View className="absolute inset-0 bg-black bg-opacity-50 items-center justify-center">
          <View className="bg-white rounded-2xl p-6 mx-6 max-w-sm w-full">
            <Text className="text-xl font-bold text-text mb-4">자격증명서 상세</Text>
            <Text className="text-sm text-textSecondary mb-2">
              ID: {selectedVC.id}
            </Text>
            <Text className="text-sm text-textSecondary mb-2">
              발급자: {selectedVC.issuer}
            </Text>
            <Text className="text-sm text-textSecondary mb-2">
              발급일: {new Date(selectedVC.issuanceDate).toLocaleDateString()}
            </Text>
            <Text className="text-sm text-textSecondary mb-4">
              검증상태: {selectedVC.isVerified ? '✓ 검증됨' : '✗ 검증 실패'}
            </Text>
            <TouchableOpacity
              onPress={() => setSelectedVC(null)}
              className="bg-primary rounded-xl py-3 items-center">
              <Text className="text-white font-semibold">닫기</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default WalletScreen;
