import Input from "@/components/authForm/Input";
import Switch from "@/components/authForm/Switch";

const AuthFormikControl = (props) => {
  switch (props.control) {
    case "input":
      return <Input {...props} />;
    case "switch":
      return <Switch {...props} />;

    default:
      return null;
  }
};

export default AuthFormikControl;