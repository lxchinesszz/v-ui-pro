<template>
  <div class="themeWrapper">
    <a-drawer :render-to-body="false" :width="340" :header="false" :visible="themeVisible" @ok="hideAppTheme"
              @cancel="hideAppTheme"
              unmountOnClose>
      <a-divider>
        主体设置
      </a-divider>
      <div class="theme-item">
        <div class="theme-img ">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/theme-light.png" alt="浅色" class="select-item"
                 :class="{selected: themeType==='light'}" @click="switchTheme('light')">
            <span>浅色</span>
          </a-space>
        </div>
        <div class="theme-img">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/theme-dark.png" alt="深色" class="select-item"
                 :class="{selected: themeType==='dark'}"
                 @click="switchTheme('dark')"
            >
            <span>浅色</span>
          </a-space>
        </div>
        <div class="theme-img">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/theme-auto.png" alt="自动" class="select-item"
                 :class="{selected: themeType==='auto'}"
                 @click="switchTheme('auto')"
            >
            <span>浅色</span>
          </a-space>
        </div>
      </div>
      <a-divider>
        布局设置
      </a-divider>
      <div class="theme-item">
        <div class="theme-img ">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/layout-chuizhi.png" alt="垂直" class="select-item"
                 :class="{selected: layoutType==='vertical'}" @click="switchLayout('vertical')">
            <span>垂直</span>
          </a-space>
        </div>
        <div class="theme-img">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/layout-shuiping.png" alt="水平" class="select-item"
                 :class="{selected: layoutType==='horizontal'}"
                 @click="switchLayout('horizontal')"
            >
            <span>水平</span>
          </a-space>
        </div>
        <div class="theme-img">
          <a-space direction="vertical" align="center">
            <img src="@/assets/image/layout-mixed.png" alt="混合" class="select-item"
                 :class="{selected: layoutType==='mixed'}"
                 @click="switchLayout('mixed')"
            >
            <span>混合</span>
          </a-space>
        </div>
      </div>
      <template #footer>
        <a-button @click="resetAppTheme">返回</a-button>
        <a-button type="primary" @click="resetAppTheme">
          重置配置
        </a-button>
      </template>
    </a-drawer>
  </div>
</template>

<script setup lang="ts">
import {useAppTheme} from "@/hooks/useAppTheme.ts";

const {themeType, layoutType, themeVisible, resetAppTheme, hideAppTheme, switchTheme, switchLayout} = useAppTheme();

</script>

<style lang="less" scoped>

.themeWrapper {
  .theme-item {
    width: 100%;
    overflow: hidden;
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
    gap: 15px;
  }

  .select-item {
    cursor: pointer;
    box-sizing: border-box;
    border: 2px transparent solid;
  }

  .selected {
    border: 2px solid transparent;
    background-image: linear-gradient(white, white),
    linear-gradient(90deg, #2196f3, #21cbf3);
    background-origin: border-box;
    background-clip: content-box, border-box;
    box-shadow: 0 2px 6px rgba(33, 150, 243, 0.3);
    transition: all 0.3s ease-in-out;
  }

  .theme-img {
    width: 30%;

    img {
      width: 100%;
      border-radius: 5px;
    }
  }

  :deep(.arco-drawer-mask) {
    background-color: transparent !important;
  }

  :deep(.arco-divider-text) {
    //background-color: var(--color-bg-2) !important;
    //border: none;
  }

  :deep(.arco-drawer) {
    /* 半透明背景 + 毛玻璃 */
    backdrop-filter: blur(10px) !important;
    -webkit-backdrop-filter: blur(10px) !important;
    //background-color: rgba(255, 255, 255, 0.2) !important;
    /* 让玻璃感更立体 */
    border: 1px solid var(--color-neutral-2);
    box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  }
}

</style>