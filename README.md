# OTA-Workshop
```
npx create-expo-app@latest ota-demo-app
```
```
eas build:configure
```
```
eas update:configure
```
```
yarn expo install expo-updates
```
```
eas update --channel preview --message "major ui via ota" -p android
```
```
npx @expo/fingerprint fingerprint:generate
```
```
eas update:rollback
```