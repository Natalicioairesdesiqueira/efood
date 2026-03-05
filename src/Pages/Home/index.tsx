import Header from "../../Components/Header";
import Footer from "../../Components/Footer";
import RestaurantCard from "../../Components/RestaurantCard";
import { Restaurante } from "../../Types";
import * as S from "./styles";

interface RestauranteComTags extends Restaurante {
  tags?: string[];
}

const restaurantes: RestauranteComTags[] = [
  {
    id: 1,
    nome: "Hioki Sushi",
    categoria: "Japonesa",
    tags: ["Destaque da semana"],
    descricao:
      "Peça já o melhor da culinária japonesa no conforto da sua casa! Sushis frescos, sashimis deliciosos e pratos quentes irresistíveis. Entrega rápida, embalagens cuidadosas e qualidade garantida.",
    imagem:
      "https://images.unsplash.com/photo-1617196034183-421b4040ed20?w=400&h=300&fit=crop",
    avaliacao: 4.9,
  },
  {
    id: 2,
    nome: "La Dolce Vita Trattoria",
    categoria: "Italiana",
    descricao:
      "A La Dolce Vita Trattoria leva a autêntica cozinha italiana até você! Desfrute de massas caseiras, pizzas deliciosas e risotos incríveis, tudo no conforto do seu lar.",
    imagem:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&h=300&fit=crop",
    avaliacao: 4.6,
  },
  {
    id: 3,
    nome: "Burger Bros",
    categoria: "Americana",
    descricao:
      "Hambúrgueres artesanais com blend exclusivo de carnes nobres e ingredientes frescos selecionados.",
    imagem:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop",
    avaliacao: 4.3,
  },
  {
    id: 4,
    nome: "Casa do Churrasco",
    categoria: "Brasileira",
    tags: ["Destaque da semana"],
    descricao:
      "As melhores carnes grelhadas na brasa com temperos artesanais e acompanhamentos tradicionais.",
    imagem:
      "https://images.unsplash.com/photo-1544025162-d76538b2a681?w=400&h=300&fit=crop",
    avaliacao: 4.6,
  },
  {
    id: 5,
    nome: "Tokyo Ramen House",
    categoria: "Japonesa",
    descricao:
      "Ramen autêntico preparado com caldo cozido por 12 horas e ingredientes importados do Japão.",
    imagem:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    avaliacao: 4.8,
  },
  {
    id: 6,
    nome: "Le Petit Bistro",
    categoria: "Francesa",
    descricao:
      "Culinária francesa clássica com um toque moderno, vinhos selecionados e ambiente sofisticado.",
    imagem:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop",
    avaliacao: 4.7,
  },
];

const Home = () => (
  <S.Container>
    <Header />
    <S.Hero>
      <S.HeroTexto>
        Viva experiências gastronômicas no conforto da sua casa
      </S.HeroTexto>
    </S.Hero>
    <S.Grid>
      {restaurantes.map((restaurante) => (
        <RestaurantCard key={restaurante.id} {...restaurante} />
      ))}
    </S.Grid>
    <Footer />
  </S.Container>
);

export default Home;
