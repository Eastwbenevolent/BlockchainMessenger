export interface WalletInfo {
  address: string;
  balance: string;
  isConnected: boolean;
}

export interface ContractAddresses {
  messagingContract: string;
  userProfileContract: string;
}

export interface Message {
  id: string;
  sender: string;
  receiver: string;
  content: string;
  timestamp: number;
  signature?: string;
  isVerified?: boolean;
}

export interface UserProfile {
  address: string;
  name: string;
  avatar?: string;
  did?: string;
  isAnonymous: boolean;
}

export interface ChatContact {
  address: string;
  name: string;
  avatar?: string;
  lastMessage?: string;
  lastMessageTime?: number;
  unreadCount: number;
}

export interface VerifiableCredential {
  id: string;
  type: string[];
  issuer: string;
  issuanceDate: string;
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
  roomId: string;
  roomName: string;
  inviterAddress: string;
  timestamp: number;
  expiresAt: number;
}

export interface DIDInfo {
  did: string;
  isAnonymous: boolean;
  publicKey: string;
}

export interface ChatRoom {
  id: string;
  name: string;
  participants: string[];
  messages: Message[];
  createdAt: number;
}

export interface VCWalletItem {
  id: string;
  type: string;
  issuer: string;
  issuedDate: string;
  isVerified: boolean;
  credential: VerifiableCredential;
}
