export interface WalletInfo {
  address: string;
  privateKey: string;
  balance: string;
}

export interface ContractAddresses {
  messagingContract: string;
  userProfileContract: string;
}

export interface Message {
  id: string;
  sender: string;
  recipient: string;
  content: string;
  timestamp: number;
  isRead: boolean;
  signature?: string;
  isVerified?: boolean;
}

export interface UserProfile {
  address: string;
  name: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen: number;
  did?: string;
  isAnonymous: boolean;
}

export interface ChatContact {
  address: string;
  name: string;
  lastMessage?: string;
  lastMessageTime?: number;
  unreadCount: number;
  isOnline: boolean;
}

// New types for VC and QR features
export interface VerifiableCredential {
  id: string;
  type: string;
  issuer: string;
  subject: string;
  issuanceDate: string;
  expirationDate?: string;
  credentialSubject: {
    id: string;
    name: string;
    [key: string]: any;
  };
  proof: {
    type: string;
    created: string;
    verificationMethod: string;
    proofPurpose: string;
    proofValue: string;
  };
  isVerified: boolean;
}

export interface QRInvitation {
  token: string;
  matrixUserId: string;
  roomId?: string;
  expiresAt?: number;
}

export interface DIDInfo {
  did: string;
  isAnonymous: boolean;
  publicKey: string;
  privateKey: string;
}

export interface ChatRoom {
  id: string;
  name: string;
  participants: string[];
  isGroup: boolean;
  createdAt: number;
  lastMessage?: Message;
}

export interface VCWalletItem {
  id: string;
  type: string;
  title: string;
  description: string;
  issuedDate: string;
  issuer: string;
  status: 'valid' | 'expired' | 'revoked';
  credential: VerifiableCredential;
}
