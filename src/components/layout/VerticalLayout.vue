<template>
  <div class="layout">
    <a-layout>
      <a-layout-sider :collapsed="sideCollapse">
        <div class="side">
          <slot name="side"/>
        </div>
      </a-layout-sider>
      <a-layout class="layout">
        <a-layout-header>
          <slot name="header">
          </slot>
        </a-layout-header>
        <a-layout-content>
          <div class="site-content">
            <slot/>
          </div>
        </a-layout-content>
      </a-layout>
    </a-layout>
  </div>
</template>
<script setup lang="ts">

import {useAppTheme} from "@/hooks/useAppTheme";

const {sideCollapse} = useAppTheme();
</script>

<style lang="less" scoped>

.layout {
  height: 100vh;
  box-sizing: border-box;

  .side {
    width: 100%;
    height: 100vh;
    overflow-y: auto;
  }

  .site-content {
    box-sizing: border-box;
  }

  :deep(.arco-layout-sider) {
    display: flex;
    flex-direction: column;
  }

  .side-logo {
    height: 50px;
    width: 100%;
    align-content: center;
  }

  .side-menu {
    flex: 1;
  }

  :deep(.arco-layout-content) {
    height: calc(100vh - 50px);
    padding: 0 !important;
  }

  :deep(.arco-layout-header) {
    height: 50px;
  }
}

.layout :deep(.arco-layout-footer),
.layout :deep(.arco-layout-sider-children) {
  display: flex;
  flex-direction: column;
  justify-content: center;
  font-size: 16px;
  font-stretch: condensed;
  text-align: center;
}


.layout :deep(.arco-layout-content) {
  height: calc(100vh - 50px);
  box-sizing: border-box;
  overflow-y: auto;
}
</style>