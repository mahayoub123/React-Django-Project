import * as React from "react";
import TextField from "@mui/material/TextField";

export default function TextForm({
  label,
  value,
  name,
  onChange,
  onBlur,
  error,
  helperText,
}) {
  const fieldId = `${name}-field`;

  return (
    <TextField
      id={fieldId}
      sx={{ width: "100%" }}
      label={label}
      variant="outlined"
      value={value}
      name={name}
      onChange={onChange}
      onBlur={onBlur}
      error={error}
      helperText={helperText}
    />
  );
}
