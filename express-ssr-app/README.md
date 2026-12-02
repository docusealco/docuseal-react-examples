# Express.js SSR Example

DocuSeal Form Builder and Signing Form rendered on the server in an Express.js application. The builder token is signed during rendering, so the API token never reaches the browser.

- `src/App.js` - signs the JWT and renders `DocusealBuilder` and `DocusealForm`
- `server.jsx` - renders the app to HTML with `react-dom/server`
- `webpack.config.js` - builds the server with Babel

## Getting Started

Copy the `.env` file and add your credentials, which can be found at [https://console.docuseal.com/api](https://console.docuseal.com/api):

```bash
cp .env .env.local
```

Install dependencies, build and run the server:

```bash
yarn install
yarn build
yarn start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
