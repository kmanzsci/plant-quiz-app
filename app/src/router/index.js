import { createRouter, createWebHistory } from 'vue-router'
import DashboardView from '../views/DashboardView.vue'
import StudyView from '../views/StudyView.vue'
import ReviewView from '../views/ReviewView.vue'
import QuizView from '../views/QuizView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/study', name: 'study', component: StudyView },
    { path: '/review', name: 'review', component: ReviewView },
    { path: '/quiz', name: 'quiz', component: QuizView },
  ],
})

export default router
