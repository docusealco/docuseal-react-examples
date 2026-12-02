# Expo Example

DocuSeal Signing Form in an Expo application. React Native has no DOM, so `DocusealForm` from `@docuseal/react` is rendered inside `react-native-webview`.

- `components/SignForm.jsx` - WebView page that loads React and `@docuseal/react` as ES modules and renders `DocusealForm` with the passed props
- `App.js` - sets the signing form URL in the `src` prop

## Getting Started

Install dependencies:

```bash
yarn install
```

Run in Expo Go, the iOS simulator or the Android emulator:

```bash
yarn start
yarn ios
yarn android
```
