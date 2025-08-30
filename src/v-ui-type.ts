export interface Theme {

    /**
     * 亮色和暗色主题的色
     */
    theme: 'light' | 'dark' | 'auto';

    /**
     * 主题色
     */
    themeColor: string;

    /**
     * 默认布局方式
     * - 水平布局则是导航在 top
     * - 垂直布局则是导航在 left
     * - 混合布局则是导航在 top点击后,子菜单在 left
     */
    layout: 'horizontal' | 'vertical' | 'mixed';

    /**
     * 侧边栏折叠
     */
    sideCollapse: boolean;

    /**
     * 水印字段
     */
    watermark: boolean;

    /**
     * 是否展示 tags
     */
    tags: boolean;

    /**
     * 是否展示面包屑
     */
    breadcrumb: boolean;

    /**
     * 菜单手风琴模式
     */
    accordion: boolean;

    /**
     * 是否展示进度条
     */
    progress: boolean;

    /**
     * 是否展示重载页面按钮
     */
    reload: boolean;

    /**
     * 展示logo
     */
    logoShow: boolean;

    /**
     * logo折叠
     */
    logoCollapse: boolean;

    /**
     * 设置按钮
     */
    settingModal: boolean;
}


export interface LogoProps  {
    src?: string,
    title?: string,
    collapsed?: boolean
}

export interface Route {
    path: string;
    title: string;
    meta?: {
        icon?: string;
    },
    children?: Route[];
}