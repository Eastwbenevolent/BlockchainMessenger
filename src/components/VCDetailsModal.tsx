import React from 'react';
import {View, Text, TouchableOpacity, Modal, ScrollView, StyleSheet} from 'react-native';
import {VerifiableCredential} from '../types';
import VCVerificationBadge from './VCVerificationBadge';

interface VCDetailsModalProps {
  isVisible: boolean;
  credential: VerifiableCredential | null;
  onClose: () => void;
}

const VCDetailsModal: React.FC<VCDetailsModalProps> = ({
  isVisible,
  credential,
  onClose,
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const truncateString = (str: string, length: number = 20) => {
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  };

  if (!credential) {
    return null;
  }

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="slide"
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              VC 상세 정보
            </Text>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeButton}>
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.content}>
            <View style={styles.contentContainer}>
              {/* Status Badge */}
              <View style={styles.badgeContainer}>
                <VCVerificationBadge
                  credential={credential}
                  size="large"
                />
              </View>

              {/* Basic Info */}
              <View style={styles.section}>
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    VC ID
                  </Text>
                  <Text style={styles.fieldValue}>
                    {truncateString(credential.id, 30)}
                  </Text>
                </View>

                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    유형
                  </Text>
                  <Text style={styles.fieldValue}>
                    {credential.type}
                  </Text>
                </View>

                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    발급자
                  </Text>
                  <Text style={styles.fieldValue}>
                    {truncateString(credential.issuer, 25)}
                  </Text>
                </View>

                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    주체
                  </Text>
                  <Text style={styles.fieldValue}>
                    {truncateString(credential.subject, 25)}
                  </Text>
                </View>
              </View>

              {/* Dates */}
              <View style={styles.section}>
                <View style={styles.field}>
                  <Text style={styles.fieldLabel}>
                    발급일
                  </Text>
                  <Text style={styles.fieldValue}>
                    {formatDate(credential.issuanceDate)}
                  </Text>
                </View>

                {credential.expirationDate && (
                  <View style={styles.field}>
                    <Text style={styles.fieldLabel}>
                      만료일
                    </Text>
                    <Text style={styles.fieldValue}>
                      {formatDate(credential.expirationDate)}
                    </Text>
                  </View>
                )}
              </View>

              {/* Credential Subject */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  자격 증명 내용
                </Text>
                <View style={styles.card}>
                  <Text style={styles.cardTitle}>
                    {credential.credentialSubject.name}
                  </Text>
                  <Text style={styles.cardSubtitle}>
                    ID: {truncateString(credential.credentialSubject.id, 30)}
                  </Text>
                </View>
              </View>

              {/* Proof Information */}
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>
                  증명 정보
                </Text>
                <View style={styles.card}>
                  <View style={styles.proofField}>
                    <Text style={styles.proofLabel}>
                      증명 유형
                    </Text>
                    <Text style={styles.proofValue}>
                      {credential.proof.type}
                    </Text>
                  </View>
                  <View style={styles.proofField}>
                    <Text style={styles.proofLabel}>
                      생성일
                    </Text>
                    <Text style={styles.proofValue}>
                      {formatDate(credential.proof.created)}
                    </Text>
                  </View>
                  <View style={styles.proofField}>
                    <Text style={styles.proofLabel}>
                      검증 방법
                    </Text>
                    <Text style={styles.proofValue}>
                      {truncateString(credential.proof.verificationMethod, 25)}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              onPress={onClose}
              style={styles.closeModalButton}>
              <Text style={styles.closeModalButtonText}>
                닫기
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '75%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1F2937',
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: '#6B7280',
    fontSize: 24,
  },
  content: {
    padding: 24,
  },
  contentContainer: {
    gap: 24,
  },
  badgeContainer: {
    alignItems: 'center',
  },
  section: {
    gap: 16,
  },
  field: {
    marginBottom: 16,
  },
  fieldLabel: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 4,
  },
  fieldValue: {
    color: '#1F2937',
    fontWeight: '500',
  },
  sectionTitle: {
    color: '#6B7280',
    fontSize: 14,
    marginBottom: 8,
  },
  card: {
    backgroundColor: '#F3F4F6',
    borderRadius: 16,
    padding: 16,
  },
  cardTitle: {
    color: '#1F2937',
    fontWeight: '500',
    marginBottom: 8,
  },
  cardSubtitle: {
    color: '#6B7280',
    fontSize: 14,
  },
  proofField: {
    marginBottom: 8,
  },
  proofLabel: {
    color: '#6B7280',
    fontSize: 12,
  },
  proofValue: {
    color: '#1F2937',
    fontSize: 14,
  },
  footer: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  closeModalButton: {
    backgroundColor: '#3182F6',
    borderRadius: 16,
    paddingVertical: 16,
  },
  closeModalButtonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: '600',
  },
});

export default VCDetailsModal;
