export type NotificacaoTipo =
  | "MARCACAO_ACEITE"
  | "MARCACAO_RECUSADA"
  | "MARCACAO_NOVA";

export interface Notificacao {
  id: string;
  utilizador_id: string;
  marcacao_id: string | null;
  tipo: NotificacaoTipo;
  mensagem: string;
  lida_em: string | null;
  criada_em: string;
}

export interface CreateNotificacaoDto {
  utilizador_id: string;
  marcacao_id?: string | null;
  tipo: NotificacaoTipo;
  mensagem: string;
}

export interface UpdateNotificacaoDto {
  lida_em?: string | null;
}

export interface NotificacaoResponseDto {
  id: string;
  utilizador_id: string;
  marcacao_id: string | null;
  tipo: NotificacaoTipo;
  mensagem: string;
  lida_em: string | null;
  criada_em: string;
}

export interface NotificacaoQueryDto {
  tipo?: NotificacaoTipo;
  lida?: boolean;
  pagina?: number;
  por_pagina?: number;
}

export interface NotificacaoListResponseDto {
  dados: NotificacaoResponseDto[];
  total: number;
  pagina: number;
  por_pagina: number;
  total_paginas: number;
}
