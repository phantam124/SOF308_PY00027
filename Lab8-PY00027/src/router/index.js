import { createRouter, createWebHistory } from 'vue-router';

// Import views
import Home from '../views/Home.vue';
import BlogList from '../views/BlogList.vue';
import BlogPost from '../views/BlogPost.vue';
import UserProfile from '../views/UserProfile.vue';
import ProfileInfo from '../views/ProfileInfo.vue';
import ProfileSettings from '../views/ProfileSettings.vue';
import Login from '../views/Login.vue';
import Dashboard from '../views/Dashboard.vue';

// Giả lập trạng thái đăng nhập
let isAuthenticated = false;

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/blogs', name: 'BlogList', component: BlogList },
  { path: '/blog/:id', name: 'BlogPost', component: BlogPost, props: true },
  {
    path: '/profile',
    name: 'UserProfile',
    component: UserProfile,
    // alias: '/me',
    children: [
      { path: 'info', name: 'ProfileInfo', component: ProfileInfo },
      { path: 'settings', name: 'ProfileSettings', component: ProfileSettings }
    ]
  },
  { path: '/login', name: 'Login', component: Login },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    beforeEnter: (to, from, next) => {
      if (isAuthenticated) {
        next();
      } else {
        next({ name: 'Login' });
      }
    }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// Cho phép Login.vue thay đổi trạng thái đăng nhập
export function setAuth(status) {
  isAuthenticated = status;
}

export default router;
