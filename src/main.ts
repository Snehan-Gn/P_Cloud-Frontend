import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'

import { msalInstance } from './msalInstance'

await msalInstance.initialize()

// Termine le flux de redirection après le retour de login.microsoftonline.com
const redirectResponse = await msalInstance.handleRedirectPromise()
const account = redirectResponse?.account ?? msalInstance.getAllAccounts()[0] ?? null
if (account) {
  msalInstance.setActiveAccount(account)
}

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.provide('msal', msalInstance)

app.mount('#app')
