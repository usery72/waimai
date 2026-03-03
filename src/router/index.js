import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'


Vue.use(VueRouter)


//路由表
const routes = [
  {
    path: '/',
    redirect: '/c'   // 访问 / 时自动跳转到 /c
  },
  {
    path: '/c',
    name: 'Container',
    component: () => import('../views/container/ContainerView.vue') 
  },
  {
   path: '/',
    name: 'home',
    component:HomeView
  },
  {
   path: '/about',
   name: 'about',
    
   component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  },
  {
    path: '/c',
    component: () => import( '../views/container/ContainerView.vue'),
    //嵌套路由
    children:[
      {
        path:'/c/p1',
        component: () => import( '../views/container/P1View.vue'),
      },
      {
        path:'/c/p2',
        component: () => import( '../views/container/P2View.vue'),
      }
    ]
  },
   {
    path: '/b',
    component: () => import( '../views/yonghu/YView.vue'),
    //嵌套路由
    children:[
      {
        path:'/b/p3',
        component: () => import( '../views/yonghu/P3View.vue'),
      },
      {
        path:'/b/p4',
        component: () => import( '../views/yonghu/P4View.vue'),
      },
      {
        path:'/b/p5',
        component: () => import( '../views/yonghu/P5View.vue'),
      }
    ]
  }
]

const router = new VueRouter({
  routes
})

export default router
