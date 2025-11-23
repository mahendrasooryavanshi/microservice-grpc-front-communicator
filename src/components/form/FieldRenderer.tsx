import ListFieldComponent from "./fields/ListFieldComponent";
import RadioFieldComponent from "./fields/RadioFieldComponent";
import TextFieldComponent from "./fields/TextFieldComponent";

export const FieldRenderer = ({ field, register, errors }: any) => {
  switch (field.fieldType) {
    case "TEXT":
      return (
        <TextFieldComponent field={field} register={register} errors={errors} />
      );

    case "LIST":
      return (
        <ListFieldComponent field={field} register={register} errors={errors} />
      );

    case "RADIO":
      return (
        <RadioFieldComponent
          field={field}
          register={register}
          errors={errors}
        />
      );

    default:
      return null;
  }
};
