export interface Doctor {
  id: string;
  titulo: DoctorTitle;
  nome: string;
  especialidade: string;
  foto_url?: string;
  resumo: string;
  sobre?: string;
  experiencia_anos?: number;
  formacao?: string[];
  idiomas?: string[];
  horario_texto?: string;
  local?: string;
  ativo: boolean;
}

export type DoctorTitle = "DR" | "DRA";

export interface CreateDoctorDto {
  titulo: DoctorTitle;
  nome: string;
  especialidade: string;
  foto_url?: string;
  resumo: string;
  sobre?: string;
  experiencia_anos?: number;
  formacao?: string[];
  idiomas?: string[];
  horario_texto?: string;
  local?: string;
}

export interface UpdateDoctorDto {
  titulo?: DoctorTitle;
  nome?: string;
  especialidade?: string;
  foto_url?: string;
  resumo?: string;
  sobre?: string;
  experiencia_anos?: number;
  formacao?: string[];
  idiomas?: string[];
  horario_texto?: string;
  local?: string;
  ativo?: boolean;
}

export interface DoctorResponseDto {
  id: string;
  titulo: DoctorTitle;
  nome: string;
  especialidade: string;
  foto_url: string | null;
  resumo: string;
  sobre: string | null;
  experiencia_anos: number | null;
  formacao: string[];
  idiomas: string[];
  horario_texto: string | null;
  local: string | null;
  ativo: boolean;
}

export interface DoctorListResponseDto {
  items: DoctorResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
}

export interface DoctorQueryDto {
  nome?: string;
  especialidade?: string;
  ativo?: boolean;
  pagina?: number;
  por_pagina?: number;
}

export interface DoctorStatusDto {
  ativo: boolean;
}
