import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '../components/HomePage.vue'
import JobDetail from '../components/JobDetail.vue'
const routes = [
    {
        path: '/',
        name: 'HomePage',
        component: HomePage
    },
     {
        path: '/jobs/:id',
        name: 'JobDetail',
        component: JobDetail
    }


]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router

