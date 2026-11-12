<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

onMounted(() => auth.refreshAccount())

const label = computed(() =>
  auth.isAuthenticated ? `Déconnexion (${auth.displayName})` : 'Connexion',
)

function onClick() {
  if (auth.isAuthenticated) {
    auth.logout()
  } else {
    auth.login()
  }
}
</script>

<template>
  <button type="button" class="login-button" @click="onClick">{{ label }}</button>
</template>

<style scoped>
.login-button {
  padding: 0.5rem 1rem;

  border: 1px solid var(--secondary-2);
  border-radius: 5px;

  background-color: var(--main);
  color: var(--third);

  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;

  transition: all 200ms;
}

.login-button:hover {
  border: 2px solid var(--third);
}
</style>
