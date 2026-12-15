// 入口只做挂载。页面、组件、路由都自己写（src/pages、src/ui 是空目录）。
import { createApp } from 'vue'
import App from './App.vue'

createApp(App).mount('#app')
