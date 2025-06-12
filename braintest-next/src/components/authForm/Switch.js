import { Formik, Form } from "formik";
import Switch from "@/components/authForm/Switch";

export default function Home() {
  return (
    <Formik
      initialValues={{ notify: false }}
      onSubmit={values => console.log(values)}
    >
      {() => (
        <Form>
          <Switch name="notify" label="Receive Notifications" />
          <button type="submit">Submit</button>
        </Form>
      )}
    </Formik>
  );
}
