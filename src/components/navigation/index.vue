<template>
  <div class="vertical-nav">
    <div class="header-item header-logo" v-if="hasSlot('icon')">
      <slot name="icon"/>
    </div>
    <div class="header-item header-nav">
      <slot/>
    </div>
    <div class="header-item header-actions" v-if="hasSlot('actions')">
      <slot name="actions"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import useVue from "@/hooks/useVue";
const {hasSlot} = useVue()
</script>

<style lang="less" scoped>
.vertical-nav {
  width: 100%;
  display: flex;
  gap: 15px;
  background-color: var(--color-menu-light-bg);
  border-bottom: 1px solid #ebebeb;
  // 加一个阴影样式
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);

  .header-item {
    height: 50px;
    display: flex;
    align-items: center;
    //background-color: red;

    // 为每个子元素设置不同颜色
    &:nth-child(1) {
      //background-color: cadetblue; // 第一个元素
    }

    &:nth-child(2) {
      //background-color: yellow; // 第二个元素
    }

    &:nth-child(3) {
      //background-color: #6c25e6; // 第三个元素
    }
  }

  .header-logo {
    width: 150px;
    box-sizing: border-box;
    padding: 0 0 0 35px;
  }

  .header-nav {
    flex: 2;
    box-sizing: border-box;
    padding: 0 15px;
  }

  .header-actions {
    flex: .5;
    display: flex;
    justify-content: end;
    box-sizing: border-box;
    padding: 0 15px;
  }
}
</style>