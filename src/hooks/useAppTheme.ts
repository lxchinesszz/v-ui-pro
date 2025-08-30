import {computed, toRefs} from "vue";
import {useLocalStorage} from '@vueuse/core'
import type {Theme} from "@/v-ui-type.ts";


export const defaultTheme: Theme = {
    theme: 'light',
    themeColor: '#409eff',
    layout: 'vertical',
    watermark: true,
    tags: true,
    breadcrumb: true,
    accordion: true,
    progress: true,
    reload: true,
    logoShow: true,
    logoCollapse: false,
    sideCollapse: true,
    settingModal: false
}

/**
 * 主题
 */
export function useAppTheme() {

    const theme = useLocalStorage<Theme>('app-theme', defaultTheme);

    const themeVisible = computed(() => theme.value.settingModal)

    const showAppTheme = () => {
        theme.value.settingModal = true
    }

    const hideAppTheme = () => {
        theme.value.settingModal = false
    }

    const resetAppTheme = () => {
        theme.value = defaultTheme;
    }

    const themeRefs = toRefs(theme.value)

    const switchTheme = (themeType: 'light' | 'dark' | 'auto') => {
        if (themeType === 'auto') {

        } else if (themeType === 'light') {
            document.body.removeAttribute("arco-theme");
        } else if (themeType === 'dark') {
            document.body.setAttribute("arco-theme", "dark");
        }
        theme.value.theme = themeType;
    }

    const themeType = computed(() => theme.value.theme);

    const layoutType = computed(() => theme.value.layout);

    const switchLayout = (layout: 'horizontal' | 'vertical' | 'mixed') => {
        theme.value.layout = layout;
    }

    const sideCollapse = computed(() => theme.value.sideCollapse);


    const switchSideCollapse = (collapse: boolean) => {
        theme.value.sideCollapse = collapse;
    }

    return {
        ...themeRefs, themeVisible, showAppTheme, hideAppTheme, resetAppTheme, switchTheme,
        themeType,layoutType,switchLayout,sideCollapse,switchSideCollapse
    }
}