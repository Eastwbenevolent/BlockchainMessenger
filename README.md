# 블록체인 메신저 (Blockchain Messenger)

안전하고 분산화된 블록체인 기반 메시징 애플리케이션입니다.

## 주요 기능

- 🔐 **블록체인 기반 보안**: Ethereum 블록체인을 통한 안전한 메시징
- 💬 **실시간 채팅**: 개인 간 안전한 메시지 교환
- 👤 **사용자 프로필**: 온라인 상태 및 사용자 정보 관리
- 💰 **지갑 통합**: 내장 지갑으로 간편한 사용
- 🌙 **다크 모드**: 사용자 친화적인 UI/UX
- 📱 **크로스 플랫폼**: Android 및 iOS 지원

## 기술 스택

- **Frontend**: React Native 0.71.14
- **Blockchain**: Ethereum (Hardhat)
- **Smart Contracts**: Solidity
- **Web3**: Ethers.js
- **Navigation**: React Navigation
- **Storage**: AsyncStorage

## 설치 및 실행

### 필수 요구사항

- Node.js 16+
- React Native CLI
- Android Studio (Android 개발용)
- Xcode (iOS 개발용)

### 설치

```bash
# 의존성 설치
npm install

# iOS 의존성 설치 (iOS 개발시)
cd ios && pod install && cd ..
```

### 개발 서버 실행

```bash
# Metro 번들러 시작
npm start

# Android 실행
npm run android

# iOS 실행
npm run ios
```

## 빌드

### Android Release 빌드

```bash
# APK 빌드
npm run build:android

# AAB (App Bundle) 빌드 (Google Play Store용)
npm run build:android-bundle
```

### 환경 변수 설정

Google Play Store 배포를 위해 다음 환경 변수를 설정하세요:

```bash
export KEYSTORE_PASSWORD="your_keystore_password"
export KEY_ALIAS="your_key_alias"
export KEY_PASSWORD="your_key_password"
```

## 스마트 컨트랙트

### 컨트랙트 배포

```bash
# Hardhat 노드 시작
npx hardhat node

# 컨트랙트 배포
npx hardhat run scripts/deploy-unified.js --network localhost
```

### 주요 컨트랙트

- **UnifiedMessagingContract**: 메시징 기능
- **UserProfileContract**: 사용자 프로필 관리

## 프로젝트 구조

```
src/
├── components/     # 재사용 가능한 컴포넌트
├── screens/        # 화면 컴포넌트
├── services/       # 비즈니스 로직 서비스
├── types/          # TypeScript 타입 정의
└── utils/          # 유틸리티 함수
```

## 라이선스

MIT License

## 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 연락처

프로젝트 관련 문의사항이 있으시면 이슈를 생성해주세요.

