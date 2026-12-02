# Express.js Example

DocuSeal Form Builder rendered on the client in an Express.js application. The page loads React and `@docuseal/react` as ES modules, and the server signs the builder token.

- `server.js` - `POST /api/docuseal/builder_token` signs the JWT with the API token
- `index.html` - requests the token and renders `DocusealBuilder`

## Getting Started

Copy DocuSeal API token from [https://console.docuseal.com/api](https://console.docuseal.com/api) and add it into the `.env` file together with your DocuSeal user email:

```bash
DOCUSEAL_TOKEN=<token>
DOCUSEAL_USER_EMAIL=<email>
```

Install dependencies:

```bash
npm install
```

Run the server:

```bash
node server.js
```

Open [http://localhost:8080](http://localhost:8080) with your browser to see the result.
