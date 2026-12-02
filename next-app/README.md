# Next.js Example

DocuSeal Form Builder and Signing Form in a Next.js application with the App Router. The builder token is signed in a Server Component, so the API token never reaches the browser.

- `src/app/page.tsx` - signs the JWT and renders `DocusealBuilder` and `DocusealForm`

## Getting Started

Copy the `.env` file and add your credentials, which can be found at [https://console.docuseal.com/api](https://console.docuseal.com/api):

```bash
cp .env .env.local
```

Install dependencies and run the development server:

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
