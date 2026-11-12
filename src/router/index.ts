import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'
import AddBookView from '../views/AddBookView.vue'
import BooksView from '@/views/BooksView.vue'
import BookView from '@/views/BookView.vue'
import RemoveBook from '@/views/RemoveBook.vue'
import BookModify from '@/views/BookModify.vue'
import { msalInstance } from '@/msalInstance'
import { loginRequest } from '@/authConfig'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/books',
      name: 'books',
      component: BooksView,
    },
    {
      path: '/book/:id',
      name: 'book',
      component: BookView,
      props: true,
    },
    {
      path: '/add-book',
      name: 'add-book',
      component: AddBookView,
      meta: { requiresAuth: true },
    },
    {
      path: '/remove-books',
      name: 'remove',
      component: RemoveBook,
      meta: { requiresAuth: true },
    },
    {
      path: '/modify/:id',
      name: 'modify',
      component: BookModify,
      meta: { requiresAuth: true },
    },
  ],
})

// Les routes d'écriture exigent un compte Microsoft connecté
router.beforeEach(async (to) => {
  if (to.meta.requiresAuth && msalInstance.getAllAccounts().length === 0) {
    await msalInstance.loginRedirect(loginRequest)
    return false
  }
})

export default router
