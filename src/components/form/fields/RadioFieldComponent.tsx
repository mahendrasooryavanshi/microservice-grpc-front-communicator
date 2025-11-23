import {
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
} from "@mui/material";

export default function RadioFieldComponent({ field, register }: any) {
  return (
    <FormControl sx={{ mt: 2 }}>
      <FormLabel>{field.name}</FormLabel>
      <RadioGroup defaultValue={field.defaultValue}>
        {field.listOfValues1.map((value: string, index: number) => (
          <FormControlLabel
            key={index}
            value={value}
            control={<Radio />}
            label={value}
            {...register(field.name)}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );
}
