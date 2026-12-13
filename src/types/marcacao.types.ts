import { Doctor } from "./doctor.types.js";

export type LocalAtendimento = "HOSPITAL" | "DOMICILIO";

export type EstadoMarcacao =
  | "PENDENTE"
  | "ACEITE"
  | "RECUSADA"
  | "CANCELADA"
  | "CONCLUIDA";

export interface Marcacao {
  id: string;
  referencia: string;
  paciente_id: string;
  doutor_id: string | null;
  data: string;
  hora: string;
  duracao_total_min: number;
  local_atendimento: LocalAtendimento;
  endereco_atendimento: string | null;
  observacoes?: string;
  subtotal: number;
  taxa_domicilio: number;
  preco_total: number;
  estado: EstadoMarcacao;
  motivo_recusa?: string | null;
  decidido_por?: string | null;
  decidido_em?: string | null;
  criado_em: string;
  atualizado_em: string;
}

export interface CreateMarcacaoDto {
  doutor_id?: string | null;
  servicos: string[];
  data: string;
  hora: string;
  local_atendimento: LocalAtendimento;
  endereco_atendimento?: string;
  observacoes?: string;
}

export interface UpdateMarcacaoDto {
  data?: string;
  hora?: string;
  doutor_id?: string | null;
  local_atendimento?: LocalAtendimento;
  endereco_atendimento?: string;
  observacoes?: string;
}

export interface MarcacaoResponseDto {
  id: string;
  referencia: string;
  estado: EstadoMarcacao;
  data: string;
  hora: string;
  doutor: Doctor | null;
  local_atendimento: LocalAtendimento;
  endereco_atendimento: string | null;
  servicos: {
    nome: string;
    preco: number;
  }[];
  subtotal: number;
  taxa_domicilio: number;
  preco_total: number;
  duracao_total_min: number;
  observacoes: string | null;
  criado_em: string;
}

export interface MarcacaoQueryDto {
  estado?: EstadoMarcacao;
  data?: string;
  doutor_id?: string;
  paciente_id?: string;
  servico_id?: string;
  pagina?: number;
  por_pagina?: number;
}

export interface MarcacaoListResponseDto {
  items: MarcacaoResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
}

export interface RecusarMarcacaoDto {
  motivo: string;
}

export interface SimularMarcacaoDto {
  servicos: string[];
  local_atendimento: LocalAtendimento;
}

export interface SimulacaoMarcacaoResponseDto {
  servicos: {
    slug: string;
    nome: string;
    preco: number;
    duracao_min: number;
  }[];
  subtotal: number;
  taxa_domicilio: number;
  preco_total: number;
  duracao_total_min: number;
  dias_semana: number[];
  abre: string;
  fecha: string;
}
