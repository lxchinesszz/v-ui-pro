<template>
  <div class="breadcrumbWrapper">
    <a-space size="large">
      <icon-menu-unfold class="cursor" v-if="sideCollapse" @click="switchSideCollapse(false)"/>
      <icon-menu-fold class="cursor" v-else @click="switchSideCollapse(true)"/>
      <a-breadcrumb>
        <a-breadcrumb-item>Home</a-breadcrumb-item>
        <a-breadcrumb-item>Channel</a-breadcrumb-item>
        <a-breadcrumb-item>News</a-breadcrumb-item>
      </a-breadcrumb>
    </a-space>
  </div>
</template>

<script setup lang="ts">

import {useAppTheme} from "@/hooks/useAppTheme";

const {sideCollapse, switchSideCollapse} = useAppTheme()
</script>

<style lang="less" scoped>
.breadcrumbWrapper{
  box-sizing: border-box;
  padding: 0 15px;
}
.cursor {
  cursor: pointer;
}
</style>