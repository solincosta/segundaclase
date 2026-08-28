import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import MenuComponent from '@/components/MenuComponent.vue';
import ComponentDefault from '@/components/ComponentDefault.vue';
import MessageComponent from '@/components/MessageComponent.vue';
import CardComponent from './components/CardComponent.vue';
import EstudentComponent from './components/EstudentComponent.vue';

const app = createApp(App).use(router);
app.component("menu-component", MenuComponent);
app.component("ComponentDefault", ComponentDefault);
app.component("MessageComponent", MessageComponent);
app.component("CardComponent", CardComponent);
app.component("EstudentComponent", EstudentComponent);
app.mount('#app');

export {app};
