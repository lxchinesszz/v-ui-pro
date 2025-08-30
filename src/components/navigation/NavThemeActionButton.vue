<template>
  <div>
    <NavActionButton @click="showAppTheme">
      <icon-settings/>
    </NavActionButton>
    <ThemeDrawer/>
  </div>
</template>

<script setup lang="ts">
import {useAppTheme} from "@/hooks/useAppTheme";
import ThemeDrawer from "@/components/theme/ThemeDrawer.vue";
import NavActionButton from "@/components/navigation/NavActionButton.vue";

const {showAppTheme} = useAppTheme()
</script>

<style scoped>

</style>