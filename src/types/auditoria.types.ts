export interface Auditoria {
  id: string;
  utilizador_id: string | null;
  acao: string;
  entidade: string;
  entidade_id: string | null;
  antes: Record<string, unknown> | null;
  depois: Record<string, unknown> | null;
  ip: string | null;
  criado_em: string;
}

export interface CreateAuditoriaDto {
  utilizador_id?: string | null;
  acao: string;
  entidade: string;
  entidade_id?: string | null;
  antes?: Record<string, unknown> | null;
  depois?: Record<string, unknown> | null;
  ip?: string | null;
}

export interface AuditoriaResponseDto {
  id: string;
  utilizador_id: string | null;
  acao: string;
  entidade: string;
  entidade_id: string | null;
  antes: Record<string, unknown> | null;
  depois: Record<string, unknown> | null;
  ip: string | null;
  criado_em: string;
}

export interface AuditoriaQueryDto {
  utilizador_id?: string;
  acao?: string;
  entidade?: string;
  entidade_id?: string;
  data_inicio?: string;
  data_fim?: string;
  pagina?: number;
  por_pagina?: number;
}

export interface AuditoriaListResponseDto {
  dados: AuditoriaResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}
