import styled from "styled-components";

export const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  border: 1px solid #e2e2e2;
`;

export const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
`;

export const Imagem = styled.img`
  width: 100%;
  height: 217px;
  object-fit: cover;
  display: block;
`;

export const TagContainer = styled.div`
  position: absolute;
  top: 16px;
  right: 16px;
  display: flex;
  gap: 8px;
`;

export const Tag = styled.span`
  background-color: #feac31;
  color: white;
  font-size: 12px;
  font-weight: bold;
  padding: 4px 8px;
  border-radius: 2px;
`;

export const Info = styled.div`
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Titulo = styled.h3`
  font-size: 18px;
  font-weight: bold;
  color: #333;
`;

export const Avaliacao = styled.span`
  font-size: 16px;
  font-weight: bold;
  color: #333;
  display: flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
`;

export const Estrela = styled.span`
  color: #feac31;
  font-size: 18px;
`;

export const Descricao = styled.p`
  font-size: 14px;
  color: #666;
  flex: 1;
  line-height: 1.5;
`;

export const Botao = styled.button`
  background-color: #e66767;
  color: white;
  border: none;
  padding: 10px 16px;
  cursor: pointer;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  margin-top: 8px;
  width: fit-content;

  &:hover {
    background-color: #c94f4f;
  }
`;
