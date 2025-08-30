<template>
  <div class="layout">
    <a-layout>
      <a-layout-sider :collapsed="sideCollapse">
        <slot name="side"/>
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
  background-color: cadetblue;

  .site-content {
    padding: 5px 10px;
  }

  :deep(.arco-layout-sider) {
    display: flex;
    flex-direction: column;
  }

  .side-logo {
    height: 50px;
    width: 100%;
    background-color: dimgrey;
    align-content: center;
  }

  .side-menu {
    flex: 1;
    background-color: darkorange;
  }

  :deep(.arco-layout-content) {
    height: calc(100vh - 50px);
    background-color: rebeccapurple;
    padding: 0 !important;
  }

  :deep(.arco-layout-header) {
    height: 50px;
    background-color: darkgreen;
  }
}

.layout :deep(.arco-layout-footer),
.layout :deep(.arco-layout-sider-children) {
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: var(--color-white);
  font-size: 16px;
  font-stretch: condensed;
  text-align: center;
}


.layout :deep(.arco-layout-footer) {
  height: 64px;
  background-color: var(--color-primary-light-4);
}

.layout :deep(.arco-layout-sider) {
  width: 206px;
  background-color: var(--color-primary-light-3);
}

.layout :deep(.arco-layout-content) {
  background-color: rgb(var(--arcoblue-6));
}
</style>