import React from "react";
import { FastField } from "formik";

const Switch = ({ name, label }) => {
  return (
    <div className="form-check form-switch">
      <FastField
        className="form-check-input"
        type="checkbox"
        role="switch"
        name={name}
      />
      <label className="form-check-label">{label}</label>
    </div>
  );
};

export default Switch;
