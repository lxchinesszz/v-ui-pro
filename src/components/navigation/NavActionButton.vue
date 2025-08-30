<template>
  <div class="nav-action-button">
    <a-tooltip :content="props.tip" :disabled="props.tip===''">
      <a-button type="outline" shape="circle" @click="() => $emit('click')">
        <template #icon>
          <slot/>
        </template>
      </a-button>
    </a-tooltip>

  </div>
</template>

<script setup lang="ts">

const props = defineProps({
  tip: {
    type: String,
    default: ''
  },
})
</script>

<style lang="less" scoped>
.nav-action-button {
  :deep(.arco-btn-shape-circle) {
    color: #757373 !important;
    border-color: #757373 !important;
  }
}
</style>