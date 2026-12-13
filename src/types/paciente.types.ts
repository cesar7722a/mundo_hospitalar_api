export type SexoPaciente = "MASCULINO" | "FEMININO" | "NAO_DEFINIDO";

export interface Paciente {
  id: string;
  utilizador_id: string;
  nome_completo: string;
  telefone: string;
  bi_numero: string;
  endereco: string;
  data_nascimento: string;
  sexo: SexoPaciente;
  criado_em: string;
  atualizado_em: string;
}

export interface CreatePacienteDto {
  nome_completo: string;
  email: string;
  password: string;
  telefone: string;
  bi_numero: string;
  endereco: string;
  data_nascimento: string;
  sexo: SexoPaciente;
}

export interface UpdatePacienteDto {
  telefone?: string;
  password_atual?: string;
  nova_password?: string;
  confirmacao_nova_password?: string;
}

export interface PacienteResponseDto {
  id: string;
  utilizador_id: string;
  nome_completo: string;
  email: string;
  telefone: string;
  bi_numero: string;
  endereco: string;
  data_nascimento: string;
  sexo: SexoPaciente;
  criado_em: string;
  atualizado_em: string;
}

export interface PacienteQueryDto {
  nome?: string;
  email?: string;
  telefone?: string;
  pagina?: number;
  por_pagina?: number;
}

export interface PacienteListResponseDto {
  items: PacienteResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
}
