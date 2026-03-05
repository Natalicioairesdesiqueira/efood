import styled from "styled-components";

export const Container = styled.div`
  max-width: 1024px;
  margin: 0 auto;
`;

export const NavBar = styled.nav`
  background-color: #fff0e6;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const NavLink = styled.span`
  font-size: 14px;
  color: #e66767;
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    color: #c94f4f;
  }
`;

export const NavText = styled.span`
  font-size: 14px;
  color: #e66767;
`;

export const Logo = styled.span`
  font-size: 20px;
  font-weight: bold;
  color: #e66767;
  border: 2px solid #e66767;
  padding: 4px 12px;
`;

export const CarrinhoInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  position: relative;
`;

export const CarrinhoTexto = styled.span`
  font-size: 14px;
  font-weight: bold;
  color: #e66767;
`;

export const CarrinhoIcone = styled.span`
  font-size: 24px;
  cursor: pointer;
`;

export const Badge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #e66767;
  color: white;
  font-size: 11px;
  font-weight: bold;
  width: 20px;
  height: 20px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Banner = styled.div`
  width: 100%;
  height: 280px;
  background: url("https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1024&h=280&fit=crop")
    center/cover no-repeat;
  position: relative;
`;

export const BannerOverlay = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.75));
  padding: 24px 32px;
`;

export const BannerTitulo = styled.h2`
  color: white;
  font-size: 32px;
  margin-bottom: 4px;
`;

export const BannerCategoria = styled.p`
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
`;

export const Content = styled.div`
  padding: 32px 24px;
`;

export const SectionTitle = styled.h3`
  font-size: 22px;
  color: #333;
  margin-bottom: 24px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
`;

export const Card = styled.div`
  background: #e66767;
  border-radius: 8px;
  overflow: hidden;
  color: white;
  display: flex;
  flex-direction: column;
`;

export const PratoImagem = styled.img`
  width: 100%;
  height: 140px;
  object-fit: cover;
`;

export const PratoInfo = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
`;

export const PratoNome = styled.h4`
  font-size: 16px;
  font-weight: bold;
`;

export const PratoDescricao = styled.p`
  font-size: 12px;
  opacity: 0.9;
  flex: 1;
  line-height: 1.4;
`;

export const PratoFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 8px;
`;

export const PratoPreco = styled.span`
  font-size: 14px;
  font-weight: bold;
`;

export const AddButton = styled.button`
  background: white;
  color: #e66767;
  border: none;
  padding: 6px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: bold;

  &:hover {
    background: #f5f5f5;
  }
`;
