import { useNavigate } from "react-router-dom";
import * as S from "./styles";

const Header = () => {
  const navigate = useNavigate();

  return (
    <S.HeaderContainer>
      <S.Logo onClick={() => navigate("/")}>eFood</S.Logo>
    </S.HeaderContainer>
  );
};

export default Header;
