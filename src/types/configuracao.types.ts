export interface Configuracao {
  taxa_domicilio: number;
  passo_horas_min: number;
  antecedencia_min: number;
  dias_maximos: number;
  idade_minima: number;
}

export interface CreateConfiguracaoDto {
  taxa_domicilio: number;
  passo_horas_min: number;
  antecedencia_min: number;
  dias_maximos: number;
  idade_minima: number;
}

export interface UpdateConfiguracaoDto {
  taxa_domicilio?: number;
  passo_horas_min?: number;
  antecedencia_min?: number;
  dias_maximos?: number;
  idade_minima?: number;
}

export interface ConfiguracaoResponseDto {
  taxa_domicilio: number;
  passo_horas_min: number;
  antecedencia_min: number;
  dias_maximos: number;
  idade_minima: number;
}
