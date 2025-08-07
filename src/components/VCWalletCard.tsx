import React from 'react';
import {View, Text, TouchableOpacity, ScrollView, StyleSheet} from 'react-native';
import {VCWalletItem} from '../types';
import VCVerificationBadge from './VCVerificationBadge';

interface VCWalletCardProps {
  vcItems: VCWalletItem[];
  onVCPress: (vcItem: VCWalletItem) => void;
  onRefresh?: () => void;
  isLoading?: boolean;
}

const VCWalletCard: React.FC<VCWalletCardProps> = ({
  vcItems,
  onVCPress,
  onRefresh,
  isLoading = false,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'valid':
        return styles.validBorder;
      case 'expired':
        return styles.expiredBorder;
      case 'revoked':
        return styles.revokedBorder;
      default:
        return styles.defaultBorder;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'valid':
        return '유효';
      case 'expired':
        return '만료됨';
      case 'revoked':
        return '취소됨';
      default:
        return '알 수 없음';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>
          VC 지갑
        </Text>
        <View style={styles.loadingContainer}>
          {[1, 2, 3].map((i) => (
            <View key={i} style={styles.loadingItem}>
              <View style={styles.loadingLine1} />
              <View style={styles.loadingLine2} />
            </View>
          ))}
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          VC 지갑
        </Text>
        {onRefresh && (
          <TouchableOpacity
            onPress={onRefresh}
            style={styles.refreshButton}>
            <Text style={styles.refreshButtonText}>
              새로고침
            </Text>
          </TouchableOpacity>
        )}
      </View>

      {vcItems.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            발급된 VC가 없습니다
          </Text>
          <Text style={styles.emptySubtitle}>
            채팅방에 참여하여 VC를 발급받으세요
          </Text>
        </View>
      ) : (
        <ScrollView style={styles.scrollView}>
          <View style={styles.itemsContainer}>
            {vcItems.map((vcItem) => (
              <TouchableOpacity
                key={vcItem.id}
                onPress={() => onVCPress(vcItem)}
                activeOpacity={0.7}
                style={[styles.vcItem, getStatusColor(vcItem.status)]}>
                <View style={styles.vcItemHeader}>
                  <View style={styles.vcItemInfo}>
                    <Text style={styles.vcItemTitle}>
                      {vcItem.title}
                    </Text>
                    <Text style={styles.vcItemDescription}>
                      {vcItem.description}
                    </Text>
                  </View>
                  <VCVerificationBadge
                    credential={vcItem.credential}
                    size="small"
                  />
                </View>

                <View style={styles.vcItemDetails}>
                  <View>
                    <Text style={styles.detailLabel}>
                      발급일
                    </Text>
                    <Text style={styles.detailValue}>
                      {formatDate(vcItem.issuedDate)}
                    </Text>
                  </View>

                  <View style={styles.detailRight}>
                    <Text style={styles.detailLabel}>
                      발급자
                    </Text>
                    <Text style={styles.detailValue}>
                      {vcItem.issuer}
                    </Text>
                  </View>
                </View>

                <View style={styles.vcItemStatus}>
                  <Text style={styles.statusText}>
                    상태: {getStatusText(vcItem.status)}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    marginHorizontal: 16,
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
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
  loadingContainer: {
    gap: 16,
  },
  loadingItem: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
  },
  loadingLine1: {
    height: 16,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    marginBottom: 8,
  },
  loadingLine2: {
    height: 12,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    width: '66%',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 32,
  },
  emptyTitle: {
    color: '#6B7280',
    fontSize: 18,
    marginBottom: 8,
  },
  emptySubtitle: {
    color: '#6B7280',
    fontSize: 14,
    textAlign: 'center',
  },
  scrollView: {
    maxHeight: 384,
  },
  itemsContainer: {
    gap: 16,
  },
  vcItem: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
    borderLeftWidth: 4,
  },
  validBorder: {
    borderLeftColor: '#10B981',
  },
  expiredBorder: {
    borderLeftColor: '#F59E0B',
  },
  revokedBorder: {
    borderLeftColor: '#EF4444',
  },
  defaultBorder: {
    borderLeftColor: '#E5E7EB',
  },
  vcItemHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  vcItemInfo: {
    flex: 1,
  },
  vcItemTitle: {
    color: '#1F2937',
    fontWeight: '600',
    fontSize: 18,
    marginBottom: 4,
  },
  vcItemDescription: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 8,
  },
  vcItemDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailLabel: {
    color: '#6B7280',
    fontSize: 12,
    marginBottom: 4,
  },
  detailValue: {
    color: '#1F2937',
    fontSize: 14,
    fontWeight: '500',
  },
  detailRight: {
    alignItems: 'flex-end',
  },
  vcItemStatus: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  statusText: {
    color: '#6B7280',
    fontSize: 12,
  },
});

export default VCWalletCard;
