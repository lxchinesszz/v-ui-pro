<template>
  <div class="layout">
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
  </div>
</template>
<script setup lang="ts">
</script>

<style lang="less" scoped>
.layout {
  height: 100vh;
  box-sizing: border-box;

  .site-content {
    box-sizing: border-box;
  }

  :deep(.arco-layout-content) {
    height: calc(100vh - 50px);
    box-sizing: border-box;
    overflow-y: auto;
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
  //background-color: rgb(var(--arcoblue-6));
}
</style>