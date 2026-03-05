import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import { Prato, ItemCarrinho } from "../../Types";
import * as S from "./styles";

const pratos: Prato[] = [
  {
    id: 1,
    nome: "Margherita",
    descricao:
      "Molho de tomate artesanal, mozzarella de búfala e manjericão fresco.",
    preco: "R$ 45,90",
    imagem:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
  },
  {
    id: 2,
    nome: "Carbonara",
    descricao:
      "Massa fresca com ovos caipiras, queijo pecorino romano e guanciale crocante.",
    preco: "R$ 52,90",
    imagem:
      "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&h=300&fit=crop",
  },
  {
    id: 3,
    nome: "Tiramisu",
    descricao:
      "Sobremesa italiana clássica com mascarpone cremoso, café espresso e cacau.",
    preco: "R$ 28,90",
    imagem:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop",
  },
  {
    id: 4,
    nome: "Lasanha Bolonhesa",
    descricao:
      "Camadas de massa fresca, molho bolonhesa tradicional e bechamel cremoso.",
    preco: "R$ 58,90",
    imagem:
      "https://images.unsplash.com/photo-1619895092538-128341789043?w=400&h=300&fit=crop",
  },
  {
    id: 5,
    nome: "Risoto de Cogumelos",
    descricao:
      "Arroz arbóreo cremoso com mix de cogumelos frescos, vinho branco e parmesão.",
    preco: "R$ 49,90",
    imagem:
      "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400&h=300&fit=crop",
  },
  {
    id: 6,
    nome: "Bruschetta",
    descricao:
      "Pão italiano artesanal torrado com tomate fresco, alho, manjericão e azeite extra virgem.",
    preco: "R$ 22,90",
    imagem:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop",
  },
];

const Perfil = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [carrinho, setCarrinho] = useState<ItemCarrinho[]>([]);

  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);

  const adicionarAoCarrinho = (prato: Prato) => {
    setCarrinho((prev) => {
      const existe = prev.find((item) => item.prato.id === prato.id);
      if (existe) {
        return prev.map((item) =>
          item.prato.id === prato.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        );
      }
      return [...prev, { prato, quantidade: 1 }];
    });
  };

  return (
    <S.Container>
      <S.NavBar>
        <S.NavLink onClick={() => navigate("/")}>Restaurantes</S.NavLink>
        <S.Logo>eFood</S.Logo>
        <S.CarrinhoInfo>
          <S.CarrinhoTexto>
            {totalItens} {totalItens === 1 ? "produto" : "produtos"} no carrinho
          </S.CarrinhoTexto>
          <S.CarrinhoIcone>🛒</S.CarrinhoIcone>
          {totalItens > 0 && <S.Badge>{totalItens}</S.Badge>}
        </S.CarrinhoInfo>
      </S.NavBar>
      <Header />
      <S.Banner>
        <S.BannerOverlay>
          <S.BannerTitulo>La Dolce Vita Trattoria</S.BannerTitulo>
          <S.BannerCategoria>Italiana • Massas • Pizzas</S.BannerCategoria>
        </S.BannerOverlay>
      </S.Banner>
      <S.Content>
        <S.SectionTitle>Cardápio</S.SectionTitle>
        <S.Grid>
          {pratos.map((prato: Prato) => (
            <S.Card key={prato.id}>
              <S.PratoImagem src={prato.imagem} alt={prato.nome} />
              <S.PratoInfo>
                <S.PratoNome>{prato.nome}</S.PratoNome>
                <S.PratoDescricao>{prato.descricao}</S.PratoDescricao>
                <S.PratoFooter>
                  <S.PratoPreco>{prato.preco}</S.PratoPreco>
                  <S.AddButton onClick={() => adicionarAoCarrinho(prato)}>
                    + Adicionar
                  </S.AddButton>
                </S.PratoFooter>
              </S.PratoInfo>
            </S.Card>
          ))}
        </S.Grid>
      </S.Content>
      <Footer />
    </S.Container>
  );
};

export default Perfil;
