import { useNavigate } from "react-router-dom";
import { Restaurante } from "../../Types";
import * as S from "./styles";

interface RestaurantCardProps extends Restaurante {
  tags?: string[];
}

const RestaurantCard = ({
  id,
  nome,
  categoria,
  descricao,
  imagem,
  avaliacao,
  tags,
}: RestaurantCardProps) => {
  const navigate = useNavigate();

  return (
    <S.Card>
      <S.ImageWrapper>
        <S.Imagem src={imagem} alt={nome} />
        <S.TagContainer>
          {tags && tags.map((tag) => <S.Tag key={tag}>{tag}</S.Tag>)}
          <S.Tag>{categoria}</S.Tag>
        </S.TagContainer>
      </S.ImageWrapper>
      <S.Info>
        <S.CardHeader>
          <S.Titulo>{nome}</S.Titulo>
          <S.Avaliacao>
            {avaliacao} <S.Estrela>★</S.Estrela>
          </S.Avaliacao>
        </S.CardHeader>
        <S.Descricao>{descricao}</S.Descricao>
        <S.Botao onClick={() => navigate(`/perfil/${id}`)}>Saiba mais</S.Botao>
      </S.Info>
    </S.Card>
  );
};

export default RestaurantCard;
