export interface Restaurante {
  id: number;
  nome: string;
  categoria: string;
  descricao: string;
  imagem: string;
  avaliacao: number;
}

export interface Prato {
  id: number;
  nome: string;
  descricao: string;
  preco: string;
  imagem: string;
}

export interface ItemCarrinho {
  prato: Prato;
  quantidade: number;
}
