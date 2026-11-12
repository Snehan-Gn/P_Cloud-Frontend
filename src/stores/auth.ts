import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { AccountInfo } from '@azure/msal-browser'
import { msalInstance } from '@/msalInstance'
import { loginRequest } from '@/authConfig'

export const useAuthStore = defineStore('auth', () => {
  const account = ref<AccountInfo | null>(msalInstance.getActiveAccount())

  const isAuthenticated = computed(() => account.value !== null)
  const displayName = computed(() => account.value?.name || account.value?.username || '')

  function refreshAccount() {
    account.value = msalInstance.getActiveAccount()
  }

  async function login() {
    // Redirige vers la page de connexion Microsoft ; le retour est géré
    // par handleRedirectPromise() dans main.ts
    await msalInstance.loginRedirect(loginRequest)
  }

  async function logout() {
    await msalInstance.logoutRedirect({
      account: account.value ?? undefined,
    })
  }

  return { account, isAuthenticated, displayName, refreshAccount, login, logout }
})
