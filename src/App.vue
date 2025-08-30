<template>
  <div id="app">
    <ThemeDrawer/>
    <Layout>
      <template #side>
        <SideMenu>
          <template #logo="{collapsed}">
            <Logo :collapsed="collapsed"/>
          </template>
        </SideMenu>
      </template>
      <template #header>
        <Nav>
          <template v-if="['horizontal'].includes(layoutType)" #logo>
            <Logo/>
          </template>
          <template #actions>
            <a-space>
              <NavThemeActionButton/>
            </a-space>
          </template>
          <!--          水平和混合显示-->
          <NavMenu v-if="['horizontal', 'mixed'].includes(layoutType)"/>
          <!--          垂直时候显示功能菜单-->
          <BreadcrumbMenu v-else/>
        </Nav>
      </template>
      <h1> Hello </h1>
    </Layout>
  </div>
</template>

<script setup lang="ts">
import Logo from "@/components/logo/Logo.vue";
import Nav from "@/components/navigation/index.vue";
import NavThemeActionButton from "@/components/navigation/NavThemeActionButton.vue";
import NavMenu from "@/components/menu/NavMenu.vue";
import {useAppTheme} from "@/hooks/useAppTheme.ts";
import BreadcrumbMenu from "@/components/menu/BreadcrumbMenu.vue";
import Layout from "@/components/layout/Layout.vue";
import SideMenu from "@/components/menu/SideMenu.vue";
import ThemeDrawer from "@/components/theme/ThemeDrawer.vue";

const {layoutType} = useAppTheme();
</script>


<style scoped>
</style>
