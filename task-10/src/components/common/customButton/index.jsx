import { GiPowerButton } from "react-icons/gi";
import { ButtonStyles } from "./styles";

const CustomButton = (props) => {
  const { onClickFunction, label, withIcon, className } = props;

  return (
    <ButtonStyles>
      <button onClick={() => onClickFunction()} className={className}>
        {label}
        {withIcon && <GiPowerButton />}
      </button>
    </ButtonStyles>
  );
};

export default CustomButton;