import { WebView } from 'react-native-webview';

export default function SignForm(formProps) {
  return (
    <WebView
      source={{ html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
          </head>
          <body>
            <div id="root"></div>
            <script type="importmap">
              {
                "imports": {
                "@docuseal/react": "https://unpkg.com/@docuseal/react@1.0.76/dist/index.esm.js",
                "react": "https://esm.sh/react@19.3.1",
                "react-dom/client": "https://esm.sh/react-dom@19.3.1/client"
                }
              }
            </script>
            <script type="module">
              import React from 'react'
              import { createRoot } from 'react-dom/client'
              import { DocusealForm } from '@docuseal/react'
              createRoot(document.getElementById('root')).render(React.createElement(DocusealForm, ${JSON.stringify(formProps)}));
            </script>
          </body>
        </html>
      ` }}
    />
  );
}
