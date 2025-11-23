import { TextField } from "@mui/material";

export default function TextFieldComponent({ field, register, errors }: any) {
  return (
    <TextField
      fullWidth
      label={field.name}
      variant="outlined"
      margin="normal"
      error={!!errors[field.name]}
      helperText={errors[field.name]?.message}
      {...register(field.name, {
        required: field.required && `${field.name} is required`,
        minLength: {
          value: field.minLength,
          message: `${field.name} must be at least ${field.minLength} characters`,
        },
        maxLength: {
          value: field.maxLength,
          message: `${field.name} can be max ${field.maxLength} characters`,
        },
      })}
    />
  );
}
