# DocuSeal React Examples

**For complete DocuSeal API and Embedding demo apps, see the [Node.js](https://github.com/docusealco/docuseal-nodejs-demo) and [Next.js](https://github.com/docusealco/docuseal-nextjs-demo) demos.**

This repository provides practical examples of integrating [DocuSeal React components](https://github.com/docusealco/docuseal-react) into various applications. Each example is a separate project in its own folder.

| Example | Stack | Components | Rendering |
|---|---|---|---|
| [express-app](express-app) | Express.js | Form Builder | Client-side |
| [express-ssr-app](express-ssr-app) | Express.js, webpack | Form Builder, Signing Form | Server-side |
| [next-app](next-app) | Next.js | Form Builder, Signing Form | Server-side |
| [DocuSealDemoApp](DocuSealDemoApp) | Expo, React Native | Signing Form | WebView |

## Configuration

The Signing Form needs only a public form URL. The Form Builder needs a JWT signed on the back-end with your API token. Copy the token from [https://console.docuseal.com/api](https://console.docuseal.com/api) and add it to the `.env` file of the example together with your DocuSeal user email:

```bash
DOCUSEAL_TOKEN=<token>
DOCUSEAL_USER_EMAIL=<email>
```

See the [documentation](https://www.docuseal.com/docs/embedded) for all component props and events.

## Express.js Example

Demonstrates the implementation of DocuSeal React components with client-side rendering in an Express.js application. The page loads React and `@docuseal/react` as ES modules and requests the builder token from the server.

[Learn more](express-app)

## Express.js SSR Example

Showcases the use of DocuSeal React components with server-side rendering in an Express.js application.

[Learn more](express-ssr-app)

## Next.js Example

Illustrates the integration of DocuSeal React components in a Next.js application with the App Router.

[Learn more](next-app)

## Expo Example

Presents the usage of DocuSeal React components within an Expo application. The component is rendered inside `react-native-webview`.

[Learn more](DocuSealDemoApp)
