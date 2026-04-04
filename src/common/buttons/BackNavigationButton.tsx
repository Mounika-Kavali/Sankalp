import { useNavigate } from "react-router-dom";
import Icon from "../../components/icons/Icon";

interface BackButtonProps {
  fontSize?: "small" | "medium" | "large";
}

function BackButton({ fontSize = "large" }: Readonly<BackButtonProps>) {
  const navigate = useNavigate();

  const handleBackArrowClick = () => {
    navigate(-1);
  };

  return (
    <Icon
      name="backArrowIcon"
      fontSize={fontSize}
      onClick={handleBackArrowClick}
      color="primary"
    />
  );
}

BackButton.defaultProps = {
  fontSize: "large"
};

export default BackButton;
