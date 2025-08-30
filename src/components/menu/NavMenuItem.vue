<template>
  <a-menu-item v-if="!children" :key="path">
    <span>{{ title }}</span>
  </a-menu-item>
  <a-sub-menu v-else>
    <template #icon><icon-apps></icon-apps></template>
    <template #title>
      <span>{{ title }}</span>
    </template>
    <NavMenuItem v-for="item in children" :route="item"/>
  </a-sub-menu>
</template>

<script setup lang="ts">
import type {Route} from "@/v-ui-type.ts";

type MenuItemProps = {
  route: Route;
}
const props = defineProps<MenuItemProps>();

const {route} = toRefs(props)

const {path, title, children} = route.value
</script>

<style scoped>

</style>
