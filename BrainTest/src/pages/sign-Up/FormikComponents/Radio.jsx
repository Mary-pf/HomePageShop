import { Fragment } from "react";
import { FastField } from "formik";

const Radio = ({ name, label, options }) => {
  return (
    <div className="mb-2">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <FastField name={name}>
        {({ field }) =>
          options.map((o) => (
            <Fragment key={o.id}>
              <input
                className="form-check-input mx-2"
                type="radio"
                id={o.id}
                {...field}
                value={o.id}
                checked={field.value === o.id}
              />
              <label htmlFor={o.id} className="mx-4">
                {o.value}
              </label>
            </Fragment>
          ))
        }
      </FastField>
    </div>
  );
};

export default Radio;
