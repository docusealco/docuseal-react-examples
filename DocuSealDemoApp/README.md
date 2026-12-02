# Expo Example

DocuSeal Signing Form in an Expo application. React Native has no DOM, so `DocusealForm` from `@docuseal/react` is rendered inside `react-native-webview`, and its `onLoad`, `onComplete` and `onDecline` callbacks are passed to React Native.

- `components/SignForm.tsx` - WebView page that loads React and `@docuseal/react` as ES modules, renders `DocusealForm` and posts its events to the app
- `components/Home.tsx` - sets the signing form URL and the signer email, shows the result

For the same app with the plain `<docuseal-form>` web component instead of React, see [docuseal-react-native](https://github.com/docusealco/docuseal-react-native).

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
