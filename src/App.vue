<script setup lang="ts">
import Logo from "@/components/logo/Logo.vue";
import Nav from "@/components/navigation/index.vue";
import NavThemeActionButton from "@/components/navigation/NavThemeActionButton.vue";
import NavMenu from "@/components/menu/NavMenu.vue";
import HorizontalLayout from "@/components/layout/HorizontalLayout.vue";
</script>

<template>
  <div id="app">
    <HorizontalLayout>
      <template #header>
        <Nav style="width: 100vw">
          <template #icon>
            <Logo/>
          </template>
          <template #actions>
            <a-space>
              <NavThemeActionButton/>
            </a-space>
          </template>
          <NavMenu/>
        </Nav>
      </template>
      <h1> Hello </h1>
    </HorizontalLayout>
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
