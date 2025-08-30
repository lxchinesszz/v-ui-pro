<template>
  <div class="menu-demo">
    <!--水平,混合 'horizontal' | 'mixed'-->
    <!--    垂直时候展示折叠按钮-->
    <a-menu v-if="['horizontal','mixed'].includes(layoutType)" class="n-menu" mode="horizontal"
            :default-selected-keys="['1']"
            :trigger-props="triggerProps">
      <NavMenuItem v-for="route in routes" :route="route"/>
    </a-menu>
  </div>
</template>

<script setup lang="ts">
import type {TriggerProps} from "@arco-design/web-vue";
import type {Route} from "@/v-ui-type.ts";
import NavMenuItem from "@/components/menu/NavMenuItem.vue";
import {useAppTheme} from "@/hooks/useAppTheme.ts";


const {layoutType} = useAppTheme();

const triggerProps: TriggerProps = {
  showArrow: false,
  animationName: 'no-menu',
  popupContainer: '.n-menu',
}

const routes: Route[] = [
  {
    path: '/dashboard',
    title: '工作台',
    children: [
      {
        path: '/dashboard/overview',
        title: '总览',
      },
      {
        path: '/dashboard/analysis',
        title: '业务分析',
        children: [
          {
            path: '/dashboard/analysis/supply',
            title: '供应链分析',
            children: [
              {
                path: '/dashboard/analysis/supply/procurement',
                title: '采购趋势',
                children: [
                  {
                    path: '/dashboard/analysis/supply/procurement/monthly',
                    title: '月度趋势', // ⭐ 第5层
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
  {
    path: '/procurement',
    title: '采购管理',
    children: [
      {
        path: '/procurement/order',
        title: '采购订单',
        children: [
          {
            path: '/procurement/order/create',
            title: '新建订单',
          },
          {
            path: '/procurement/order/list',
            title: '订单列表',
            children: [
              {
                path: '/procurement/order/list/pending',
                title: '待审核订单',
                children: [
                  {
                    path: '/procurement/order/list/pending/detail',
                    title: '订单详情', // ⭐ 第5层
                  },
                ],
              },
              {
                path: '/procurement/order/list/completed',
                title: '已完成订单',
              },
            ],
          },
        ],
      },
      {
        path: '/procurement/supplier',
        title: '供应商管理',
        children: [
          {
            path: '/procurement/supplier/list',
            title: '供应商档案',
            children: [
              {
                path: '/procurement/supplier/list/detail',
                title: '档案详情',
                children: [
                  {
                    path: '/procurement/supplier/list/detail/qualification',
                    title: '资质信息',
                    children: [
                      {
                        path: '/procurement/supplier/list/detail/qualification/license',
                        title: '营业执照', // ⭐ 第5层
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            path: '/procurement/supplier/contract',
            title: '合同管理',
          },
        ],
      },
    ],
  },
  {
    path: '/sales',
    title: '销售管理',
    children: [
      {
        path: '/sales/order',
        title: '销售订单',
        children: [
          {
            path: '/sales/order/list',
            title: '订单列表',
            children: [
              {
                path: '/sales/order/list/pending',
                title: '待发货',
                children: [
                  {
                    path: '/sales/order/list/pending/dispatch',
                    title: '调度单',
                    children: [
                      {
                        path: '/sales/order/list/pending/dispatch/track',
                        title: '运输跟踪', // ⭐ 第5层
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: '/sales/customer',
        title: '客户管理',
      },
    ],
  },
  {
    path: '/inventory',
    title: '库存管理',
    children: [
      {
        path: '/inventory/inbound',
        title: '入库管理',
        children: [
          {
            path: '/inventory/inbound/purchase',
            title: '采购入库',
            children: [
              {
                path: '/inventory/inbound/purchase/batch',
                title: '批次入库',
                children: [
                  {
                    path: '/inventory/inbound/purchase/batch/quality',
                    title: '质检记录', // ⭐ 第5层
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: '/inventory/outbound',
        title: '出库管理',
      },
    ],
  },
  {
    path: '/finance',
    title: '财务管理',
    children: [
      {
        path: '/finance/payable',
        title: '应付管理',
        children: [
          {
            path: '/finance/payable/invoice',
            title: '应付发票',
          },
          {
            path: '/finance/payable/payment',
            title: '付款管理',
            children: [
              {
                path: '/finance/payable/payment/detail',
                title: '付款详情',
                children: [
                  {
                    path: '/finance/payable/payment/detail/voucher',
                    title: '凭证信息',
                    children: [
                      {
                        path: '/finance/payable/payment/detail/voucher/audit',
                        title: '凭证审核', // ⭐ 第5层
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        path: '/finance/report',
        title: '财务报表',
      },
    ],
  },
  {
    path: '/system',
    title: '系统管理',
    children: [
      {
        path: '/system/user',
        title: '用户管理',
      },
      {
        path: '/system/role',
        title: '角色权限',
      },
    ],
  },
]

</script>
<style lang="less" scoped>
.menu-demo {
  height: 100%;
  width: 100%;

  :deep(.arco-menu-horizontal .arco-menu-inner) {
    padding: 10px !important;
  }

  :deep(.arco-menu-selected-label) {
    bottom: -10px !important;
  }

  //
  //:deep(.no-menu-enter-active) {
  //  animation-name: fadeIn;
  //  animation-duration: 0.3s;
  //  animation-fill-mode: forwards;
  //}
  //
  //
  //:deep(.no-menu-leave-active) {
  //  animation-name: fadeOut;
  //  animation-duration: 0.6s;
  //  animation-fill-mode: forwards;
  //}

  :deep(.no-menu-enter-active) {
    //animation-name: backInDown;
    animation-name: slideDownIn;
    animation-duration: .6s;
    animation-fill-mode: forwards;
  }

  :deep(.no-menu-leave-active) {
    //animation-name: fadeOutUp;
    animation-name: slideUpOut;
    animation-duration: .6s;
    animation-fill-mode: forwards;
  }

  @keyframes slideDownIn {
    0% {
      opacity: 0;
      transform: translateY(-20px); /* 从上往下 */
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes slideUpOut {
    0% {
      opacity: 1;
      transform: translateY(0);
    }
    100% {
      opacity: 0;
      transform: translateY(-20px); /* 向上移除 */
    }
  }

}
</style>