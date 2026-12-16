import { SexoPaciente } from "./paciente.types.js";

export type PapelUtilizador = "PACIENTE" | "ADMIN";

export interface Utilizador {
  id: string;
  email: string;
  password_hash: string;
  papel: PapelUtilizador;
  ativo: boolean;
  email_verificado_em: string | null;
  criado_em: string;
  atualizado_em: string;
}

export interface CreateUtilizadorDto {
  email: string;
  password: string;
  papel: PapelUtilizador;
}
export interface LoginUtilizadorDto {
  email: string;
  password: string;
}

export interface UpdateUtilizadorDto {
  email?: string;
  password_atual?: string;
  nova_password?: string;
  confirmacao_password?: string;
}

export interface UpdateUtilizadorStatusDto {
  ativo: boolean;
}

export interface UtilizadorResponseDto {
  id: string;
  email: string;
  papel: PapelUtilizador;
  ativo: boolean;
  email_verificado_em: string | null;
  criado_em: string;
  atualizado_em: string;
}

export interface UtilizadorQueryDto {
  pesquisa?: string;
  papel?: PapelUtilizador;
  ativo?: boolean;
  pagina?: number;
  por_pagina?: number;
}

export interface UtilizadorListResponseDto {
  dados: UtilizadorResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}

export interface RegistoUtilizadorDto {
  email: string;
  password: string;
  confirmacao_password: string;

  nome_completo: string;
  data_nascimento: string;
  sexo: SexoPaciente;
  bi_numero: string;
  telefone: string;
  endereco: string;
}
