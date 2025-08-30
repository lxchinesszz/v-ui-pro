<template>
  <div>
    <div v-if="collapsed">
      <img :src="src" alt="logo" class="logo-img animate__animated animate__backInDown"/>
    </div>
    <a-space v-else>
      <img :src="src" alt="logo" class="logo-img animate__animated animate__pulse"/>
      <div>
       <span
           v-for="(char, index) in titleChars"
           :key="index"
           :class="`char-${index} chat-item animate__animated animate__lightSpeedInLeft`"
           :style="{
                    animationDelay: `${index * 0.1}s`,
                    animationFillMode: 'both',
                    animationDuration: '0.6s'
           }"
       >
        {{ char }}
      </span>
      </div>
    </a-space>
  </div>
</template>

<script setup lang="ts">
import type {LogoProps} from "@/v-ui-type.ts";

const props = withDefaults(defineProps<LogoProps>(), {
  src: 'https://vitejs.cn/vite6-cn/logo.svg',
  title: 'V-UI Pro',
  collapsed: false
})

const {src, title, collapsed} = toRefs(props)

/**
 * 将字符串拆分成字符数组
 * @param text 输入字符串
 */
function splitTitle(text: string): string[] {
  return text.split('')
}

const titleChars = computed(() => splitTitle(title.value))

</script>
<style lang="less" scoped>

.logo-img {
  width: 24px;
  height: auto;
}

.chat-item {
  font-weight: bold;
  font-size: 20px;
}

/* 单独控制每个字符样式 */
.char-0 {
  color: #42b883;
}

/* N */
.char-1 {
  color: #35495e;
}

/* o */
.char-2 {
  color: #ff5722;
}

/* U */
.char-3 {
  color: #2196f3;
}

/* I */
</style>