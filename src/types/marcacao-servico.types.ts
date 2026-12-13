export interface MarcacaoServico {
  id: string;
  marcacao_id: string;
  servico_id: string;
  nome_servico: string;
  preco: number;
  duracao_min: number;
}

export interface CreateMarcacaoServicoDto {
  marcacao_id: string;
  servico_id: string;
  nome_servico: string;
  preco: number;
  duracao_min: number;
}

export interface UpdateMarcacaoServicoDto {
  nome_servico?: string;
  preco?: number;
  duracao_min?: number;
}

export interface MarcacaoServicoResponseDto {
  id: string;
  marcacao_id: string;
  servico_id: string;
  nome_servico: string;
  preco: number;
  duracao_min: number;
}

export interface MarcacaoServicoQueryDto {
  marcacao_id?: string;
  servico_id?: string;
}
