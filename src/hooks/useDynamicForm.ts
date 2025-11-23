import { useForm } from "react-hook-form";
import { formJSON } from "@/utils/jsonFormData";

export const useDynamicForm = () => {
    const form = useForm({
        defaultValues: formJSON.data.reduce((acc, field) => {
            acc[field.name] = field.defaultValue || "";
            return acc;
        }, {} as any),
    });

    return { form };
};
