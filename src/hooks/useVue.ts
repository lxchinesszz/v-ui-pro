import {useSlots} from 'vue';

/**
 * vue 相关语法处理
 */
export default function useVue() {

    const slots = useSlots();

    /**
     * 判断组件是否包含指定名称的插槽
     * @param slotName 插槽名称
     * @returns boolean 是否包含该插槽
     */
    const hasSlot = (slotName: string): boolean => {
        return !!slots[slotName]
    }

    return {
        hasSlot
    }
}