<template>
  <div>
    <NavActionButton @click="showAppTheme">
      <icon-settings/>
    </NavActionButton>
    <ThemeDrawer v-if="customDrawer"/>
  </div>
</template>

<script setup lang="ts">
import {useAppTheme} from "@/hooks/useAppTheme";
import ThemeDrawer from "@/components/theme/ThemeDrawer.vue";
import NavActionButton from "@/components/navigation/NavActionButton.vue";
import {computed} from "vue";

/**
 * 自定义抽屉，默认情况下抽屉是内置的, 只要使用了这个主题按钮就会内置抽屉。
 * 但是有些情况，这个按钮在插槽中，当插槽多次渲染就会导致抽屉闪动。因为被多次渲染了。
 * 所以这种情况下，需要使用自定义抽屉。将抽屉组件放到不会被多次渲染的地方。解决频繁渲染导致的闪动。
 */
const props = defineProps({
  custom: {
    type: Boolean,
    default: false
  }
})
const customDrawer = computed(() => props.custom)
const {showAppTheme} = useAppTheme()
</script>

<style scoped>

</style>