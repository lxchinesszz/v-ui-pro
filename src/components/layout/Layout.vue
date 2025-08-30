<template>
  <div>
    <div v-if="layoutType==='horizontal'" class="layout-item">
      <component :is="h(HorizontalLayout,{...$attrs},$slots)"/>
    </div>
    <div v-else-if="layoutType==='vertical'" class="layout-item">
      <component :is="h(VerticalLayout,{...$attrs},$slots)"/>
    </div>
    <div v-else class="layout-item">
      <component :is="h(MixedLayout,{...$attrs},$slots)"/>
    </div>
  </div>
</template>

<script setup lang="ts">
import {useAppTheme} from "@/hooks/useAppTheme.ts";
import HorizontalLayout from "@/components/layout/HorizontalLayout.vue";
import MixedLayout from "@/components/layout/MixedLayout.vue";
import VerticalLayout from "@/components/layout/VerticalLayout.vue";
import {h} from 'vue';

const {layoutType} = useAppTheme()
</script>

<style scoped>
.layout-item {
  animation-name: fadeInRight;
  animation-duration: .3s;
  height: 100%;
}

</style>