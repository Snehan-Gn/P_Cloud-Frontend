import axios from 'axios'
import { msalInstance } from '@/msalInstance'
import { loginRequest } from '@/authConfig'

// File for api calls and stuff
const apiClient = axios.create({
  baseURL: '/api',
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

// Ajoute le token Azure AD à chaque requête si un compte est connecté
apiClient.interceptors.request.use(async (config) => {
  const account = msalInstance.getActiveAccount() ?? msalInstance.getAllAccounts()[0]
  if (account) {
    try {
      const result = await msalInstance.acquireTokenSilent({ ...loginRequest, account })
      config.headers.Authorization = `Bearer ${result.accessToken}`
    } catch {
      // Token non récupérable en silencieux (consentement requis, session expirée...)
      await msalInstance.acquireTokenRedirect({ ...loginRequest, account })
    }
  }
  return config
})

// Client pour les fonctions serverless (Azure Functions).
// En dev : /fn est redirigé par Vite vers `func start` (localhost:7071).
// En prod : VITE_FUNCTIONS_URL = https://<function-app>.azurewebsites.net/api
const functionsClient = axios.create({
  baseURL: import.meta.env.VITE_FUNCTIONS_URL || '/fn',
  headers: { Accept: 'application/json' },
})

export default {
  // Note moyenne calculée par la fonction serverless bookRating
  getBookRating(id) {
    return functionsClient.get(`/rating/${id}`)
  },
  getBook(id) {
    return apiClient.get(`/ouvrages/${id}`)
  },
  getBooks() {
    return apiClient.get(`/ouvrages/`)
  },
  getComments() {
    return apiClient.get(`/commentaires/`)
  },
  addBookToDB(newBook) {
    return apiClient.post('/ouvrages/', newBook)
  },

  searchBook(query) {
    return apiClient.get(`/ouvrages/?titre_like=${query}`)
  },
  updateBook(id, modifiedBook) {
    return apiClient.put(`/ouvrages/${id}`, modifiedBook)
  },
  deleteBook(id) {
    return apiClient.delete(`/ouvrages/${id}`)
  },
  addCommentary(commentary) {
    return apiClient.post(`/commentaires/`, commentary)
  },
  getLatestBooks(nb) {
    return apiClient.get(`/ouvrages?_sort=id&_order=desc&_limit=${nb}`)
  },
}
