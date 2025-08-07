import React, {useState} from 'react';
import {View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {RootTabParamList} from '../../App';
import VCWalletCard from '../components/VCWalletCard';
import VCDetailsModal from '../components/VCDetailsModal';
import {VCWalletItem, VerifiableCredential} from '../types';

type WalletScreenNavigationProp = BottomTabNavigationProp<RootTabParamList, 'Wallet'>;

const WalletScreen: React.FC = () => {
  const navigation = useNavigation<WalletScreenNavigationProp>();
  const [selectedVC, setSelectedVC] = useState<VerifiableCredential | null>(null);
  const [showVCDetails, setShowVCDetails] = useState(false);

  // Mock VC wallet items
  const [vcItems] = useState<VCWalletItem[]>([
    {
      id: '1',
      type: 'ChatRoomAccess',
      title: '채팅방 접근 권한',
      description: '블록체인 메신저 채팅방에 대한 접근 권한',
      issuedDate: '2024-01-15T10:30:00Z',
      issuer: 'BlockchainMessenger',
      status: 'valid',
      credential: {
        id: 'vc_1',
        type: 'ChatRoomAccess',
        issuer: 'did:example:issuer',
        subject: 'did:example:user',
        issuanceDate: '2024-01-15T10:30:00Z',
        credentialSubject: {
          id: 'did:example:user',
          name: '사용자',
        },
        proof: {
          type: 'Ed25519Signature2020',
          created: '2024-01-15T10:30:00Z',
          verificationMethod: 'did:example:issuer#key-1',
          proofPurpose: 'assertionMethod',
          proofValue: 'z58D...',
        },
        isVerified: true,
      },
    },
    {
      id: '2',
      type: 'IdentityVerification',
      title: '신원 검증',
      description: '사용자 신원이 검증되었음을 증명',
      issuedDate: '2024-01-10T14:20:00Z',
      issuer: 'IdentityProvider',
      status: 'valid',
      credential: {
        id: 'vc_2',
        type: 'IdentityVerification',
        issuer: 'did:example:identity',
        subject: 'did:example:user',
        issuanceDate: '2024-01-10T14:20:00Z',
        credentialSubject: {
          id: 'did:example:user',
          name: '검증된 사용자',
        },
        proof: {
          type: 'Ed25519Signature2020',
          created: '2024-01-10T14:20:00Z',
          verificationMethod: 'did:example:identity#key-1',
          proofPurpose: 'assertionMethod',
          proofValue: 'z58D...',
        },
        isVerified: true,
      },
    },
  ]);

  const handleVCPress = (vcItem: VCWalletItem) => {
    setSelectedVC(vcItem.credential);
    setShowVCDetails(true);
  };

  const handleRefresh = () => {
    Alert.alert('새로고침', 'VC 목록을 새로고침합니다.');
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            VC 지갑
          </Text>
          <Text style={styles.headerSubtitle}>
            발급받은 검증 가능한 자격 증명
          </Text>
        </View>

        {/* Wallet Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statsCard}>
            <View style={styles.statsHeader}>
              <Text style={styles.statsTitle}>
                지갑 통계
              </Text>
              <TouchableOpacity
                onPress={handleRefresh}
                style={styles.refreshButton}>
                <Text style={styles.refreshButtonText}>
                  새로고침
                </Text>
              </TouchableOpacity>
            </View>
            
            <View style={styles.statsRow}>
              <View style={styles.statItem}>
                <Text style={styles.statNumber}>
                  {vcItems.length}
                </Text>
                <Text style={styles.statLabel}>
                  발급된 VC
                </Text>
              </View>
              <View style={styles.statItem}>
                <Text style={styles.statNumberValid}>
                  {vcItems.filter(vc => vc.status === 'valid').length}
                </Text>
                <Text style={styles.statLabel}>
                  유효한 VC
                </Text>
              </View>
            </View>
          </View>
        </View>

        {/* VC Wallet Card */}
        <VCWalletCard
          vcItems={vcItems}
          onVCPress={handleVCPress}
          onRefresh={handleRefresh}
        />
      </ScrollView>

      {/* VC Details Modal */}
      <VCDetailsModal
        isVisible={showVCDetails}
        credential={selectedVC}
        onClose={() => {
          setShowVCDetails(false);
          setSelectedVC(null);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1F2937',
  },
  headerSubtitle: {
    color: '#6B7280',
    marginTop: 4,
  },
  statsContainer: {
    padding: 24,
  },
  statsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
  },
  refreshButton: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  refreshButtonText: {
    color: '#3182F6',
    fontWeight: '500',
    fontSize: 14,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 24,
  },
  statItem: {
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3182F6',
  },
  statNumberValid: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
  },
  statLabel: {
    color: '#6B7280',
    fontSize: 14,
  },
});

export default WalletScreen;
