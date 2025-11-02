import * as React from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormHelperText from '@mui/material/FormHelperText';
import FormControl from '@mui/material/FormControl';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';

export default function PasswordField({
  className,
  size,
  label,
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
  language,
}) {
  const [showPassword, setShowPassword] = React.useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap" }}>
      <FormControl
        variant={variant}
        className={`${errors ? "mb-0" : "mb-5"} ${className}`}
        size={size}
      >
        {/* <InputLabel
          htmlFor={id}
          style={{ color: errors && touched ? "#d32f2f" : "#6c6f6d" }}
        >
          {label}
        </InputLabel> */}
        <OutlinedInput
          error={touched && Boolean(errors)}
          id={id}
          name={name}
          type={showPassword ? "text" : "password"}
          endAdornment={
            <InputAdornment position="end">
              <IconButton
                aria-label="toggle password visibility"
                onClick={handleClickShowPassword}
                onMouseDown={handleMouseDownPassword}
                edge="end"
                style={{ color: errors && touched ? "#d32f2f" : "inherit" }} // Change button color to red if there's an error
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          }
          placeholder={placeholder}
          className={`${errors && touched ? "mb-0" : "mb-5"} ${className}`}
          label={label}
          value={value} // Make sure to bind the value
          onChange={onChange} // Bind the handleChange function
          onBlur={onBlur} // Bind the onBlur function
          required={required}
        />
        {touched &&
          errors && ( // Render helper text only when touched and there are errors
            <FormHelperText
              error
              sx={{ textAlign: language === "ar" ? "right" : "left" }}
            >
              {errors}
            </FormHelperText>
          )}
      </FormControl>
    </Box>
  );
}
