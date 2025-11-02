import React from "react";
import PropTypes from "prop-types";
import { IMaskInput } from "react-imask";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

const TextMaskAdapter = React.forwardRef(function TextMaskAdapter(props, ref) {
  const { onChange, ...other } = props;
  return (
    <IMaskInput
      {...other}
      mask="+0 000 0000000"
      definitions={{
        "+": /[1-9]/,
      }}
      inputRef={ref}
      onAccept={(value) => onChange({ target: { name: props.name, value } })}
      overwrite
    />
  );
});

TextMaskAdapter.propTypes = {
  name: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
};

const PhoneNumber = ({
  className,
  value,
  onChange,
  placeholder,
  label,
  size,
  variant,
  name,
}) => {
  return (
    <div className={className}>
      <Box noValidate autoComplete="off">
        <TextField
          name={name}
          label={label}
          value={value}
          size={size}
          className={className}
          variant={variant}
          onChange={onChange}
          placeholder={placeholder}
          InputProps={{
            inputComponent: TextMaskAdapter,
          }}
        />
      </Box>
    </div>
  );
};

PhoneNumber.propTypes = {
  className: PropTypes.string,
  value: PropTypes.string, // Make the value optional
  onChange: PropTypes.func.isRequired,
};
export default PhoneNumber;
