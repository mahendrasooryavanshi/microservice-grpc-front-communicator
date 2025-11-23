import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function ListFieldComponent({ field, register }: any) {
  return (
    <FormControl fullWidth sx={{ mt: 2 }}>
      <InputLabel>{field.name}</InputLabel>
      <Select
        defaultValue={field.defaultValue}
        label={field.name}
        {...register(field.name)}
      >
        {field.listOfValues1.map((item: string, index: number) => (
          <MenuItem key={index} value={item}>
            {item}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
