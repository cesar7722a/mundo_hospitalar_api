export interface ZonaIntervencao {
  id: string;
  nome: string;
  municipio: string;
  ativa: boolean;
}

export interface CreateZonaIntervencaoDto {
  nome: string;
  municipio: string;
  ativa?: boolean;
}

export interface UpdateZonaIntervencaoDto {
  nome?: string;
  municipio?: string;
  ativa?: boolean;
}

export interface ZonaIntervencaoResponseDto {
  id: string;
  nome: string;
  municipio: string;
  ativa: boolean;
}

export interface ZonaIntervencaoQueryDto {
  nome?: string;
  municipio?: string;
  ativa?: boolean;
  pagina?: number;
  por_pagina?: number;
}

export interface ZonaIntervencaoListResponseDto {
  dados: ZonaIntervencaoResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}
