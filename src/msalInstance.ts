import { PublicClientApplication } from '@azure/msal-browser'
import { msalConfig } from './authConfig'

// Instance unique, utilisable partout (store, router guard, intercepteurs axios)
export const msalInstance = new PublicClientApplication(msalConfig)
