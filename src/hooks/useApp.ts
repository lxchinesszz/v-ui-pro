import {ref} from "vue";
import type {Route} from "@/v-ui-type.ts";

/**
 * 应用相关的函数
 */
export default function useApp() {

    /**
     * 可跳转路由
     */
    const appRoute = ref<Route[]>([]);

    /**
     * 侧边栏路由
     */
    const sideRoute = ref<Route[]>([]);

    return {
        appRoute,
        sideRoute
    }
}