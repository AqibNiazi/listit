import React from "react";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { languageState } from "@store/translationSlice";
import useTranslate from "@hooks/useTranslate";
import { useDispatch, useSelector } from "react-redux";




export default function SelectBox({
  id,
  label,
  options,
  value,
  handleChange,
  name,
  className,
  required,
  maxHeight,
  size,
  defaultValue,
}) {
  const lang = useSelector(languageState);
  const { t } = useTranslate();


  return (
    <div className={className}>
      <FormControl fullWidth size={size} >
        <InputLabel id={id}
        >{label}</InputLabel  >
        <Select
          labelId={id}
          id={id}
          name={name}
          value={value}
          label={label}
          required={required}
          onChange={handleChange}
          defaultValue={defaultValue}
          MenuProps={{
            anchorOrigin: {
              vertical: "bottom",
              horizontal: "left",
            },
            transformOrigin: {
              vertical: "top",
              horizontal: "left",
            },
            marginThreshold: 8,
            PaperProps: {
              style: {
                maxHeight: maxHeight || 250,
              },
            },
          }}
        >
          {options?.map((item) => (
            <MenuItem value={item} key={item} className={`mt-1`}

            >
              {item}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </div>
  );
}
