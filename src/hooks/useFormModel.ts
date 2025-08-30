import type {FormSearchProps} from '@/components/v-ui-pro'
import {Form} from "@arco-design/web-vue";
import {useComponentRef} from "./useComponentRef";
import {ref, watch} from "vue";

export function useFormModel(props: FormSearchProps, emit: any) {

    const formRef = useComponentRef(Form)

    const {modelValue, loading, formItemAttributes} = props;

    console.log(`解构modelValue:${JSON.stringify(modelValue)}`)
    formItemAttributes.forEach(item => {
        // 没有这个 key
        if (!Object.keys(modelValue).includes(item.field)) {
            modelValue[item.field] = item.defaultValue ?? null
        } else {
            modelValue[item.field] = item.defaultValue ?? null
        }
    })

    const model = ref(modelValue);

    watch(() =>
            model.value,
        (newVal) => {
            emit('update:modelValue', newVal)
        },
        {deep: true, immediate: false}
    )

    console.log(`绑定属性modelValue:${JSON.stringify(model.value)}`)
    return {model, loading, formItemAttributes, formRef}

}