export const env = {
  clerkPublishableKey: import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string,
  firebase: {
    apiKey:            import.meta.env.VITE_FIREBASE_API_KEY as string,
    authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string,
    projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID as string,
    storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string,
    messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string,
    appId:             import.meta.env.VITE_FIREBASE_APP_ID as string,
  },
  stripePublishableKey: import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY as string,
  appName:     (import.meta.env.VITE_APP_NAME     || 'BelezaStore') as string,
  appUrl:      (import.meta.env.VITE_APP_URL      || 'http://localhost:5173') as string,
  defaultLocale: (import.meta.env.VITE_DEFAULT_LOCALE || 'pt-BR') as 'pt-BR' | 'en-US' | 'fr-FR',
  defaultCurrency: (import.meta.env.VITE_DEFAULT_CURRENCY || 'BRL') as 'BRL' | 'USD' | 'EUR',
  isDev:  import.meta.env.DEV  as boolean,
  isProd: import.meta.env.PROD as boolean,
}