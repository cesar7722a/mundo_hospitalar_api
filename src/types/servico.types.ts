export type CategoriaServico =
  | "Consulta"
  | "Exame"
  | "Imagiologia"
  | "Laboratório";

export type DiaSemana = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface Servico {
  id: string;
  slug: string;
  nome: string;
  categoria?: CategoriaServico;
  preco: number;
  descricao: string;
  dias_semana: DiaSemana[];
  abre: string;
  fecha: string;
}

export interface CreateServicoDto {
  slug: string;
  nome: string;
  categoria?: CategoriaServico;
  preco: number;
  descricao: string;
  dias_semana: DiaSemana[];
  abre: string;
  fecha: string;
}

export interface UpdateServicoDto {
  slug?: string;
  nome?: string;
  categoria?: CategoriaServico;
  preco?: number;
  descricao?: string;
  dias_semana?: DiaSemana[];
  abre?: string;
  fecha?: string;
}

export interface ServicoResponseDto {
  id: string;
  slug: string;
  nome: string;
  categoria: CategoriaServico | null;
  preco: number;
  descricao: string;
  dias_semana: DiaSemana[];
  abre: string;
  fecha: string;
}

export interface ServicoQueryDto {
  nome?: string;
  categoria?: CategoriaServico;
  ativo?: boolean;
  pagina?: number;
  por_pagina?: number;
}

export interface ServicoListResponseDto {
  items: ServicoResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
}
