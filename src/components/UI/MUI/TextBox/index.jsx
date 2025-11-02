import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import * as React from "react";

// import { outlinedInputClasses } from "@mui/material/OutlinedInput";

// import { createTheme, ThemeProvider, useTheme } from "@mui/material/styles";

// const customTheme = (outerTheme) =>
//   createTheme({
//     palette: {
//       mode: outerTheme.palette.mode,
//     },
//     components: {
//       MuiTextField: {
//         styleOverrides: {
//           root: {
//             "--TextField-brandBorderColor": "#D3D3D3",
//             "--TextField-brandBorderHoverColor": "#A2B615",
//             "--TextField-brandBorderFocusedColor": "#A2B615",
//             "& label.Mui-focused": {
//               color: "var(--TextField-brandBorderFocusedColor)",
//             },
//           },
//         },
//       },
//       MuiOutlinedInput: {
//         styleOverrides: {
//           notchedOutline: {
//             borderColor: "var(--TextField-brandBorderColor)",
//           },
//           root: {
//             [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
//               borderColor: "var(--TextField-brandBorderHoverColor)",
//             },
//             [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
//               borderColor: "var(--TextField-brandBorderFocusedColor)",
//             },
//           },
//         },
//       },
//     },
//   });

export default function TextBox({
  className,
  size,
  label,
  type,
  id,
  value,
  variant,
  onChange,
  placeholder,
  required,
  name,
  onBlur,
  errors,
  touched,
  sx,
  language,
}) {
  // const outerTheme = useTheme();
  return (
    <div
      className={`${errors && touched ? "mb-0" : "mb-5"} ${className}`}
      sx={sx}
    >
      <Box noValidate autoComplete="off">
        {/* <ThemeProvider theme={customTheme(outerTheme)}> */}
        <TextField
          error={touched && Boolean(errors)}
          id={id}
          type={type}
          name={name}
          label={label}
          variant={variant}
          size={size}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          onBlur={onBlur}
          className={className}
          sx={{
            "&::placeholder": {
              fontFamily: "Montserrat",
              color: "gray",
            },
            ".MuiFormHelperText-root": {
              textAlign: language === "ar" ? "right" : "left",
              marginBottom: 0,
            },
            ...sx,
          }}
          helperText={touched && errors}
        />
        {/* </ThemeProvider> */}
      </Box>
    </div>
  );
}
