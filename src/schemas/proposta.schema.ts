import { z } from 'zod';

const CNPJ_CONFIGURADO = '12345678000190';
const regexData = /^\d{4}-\d{2}-\d{2}$/;

export const consultaPropostaSchema = z
  .object({
    cnpj_operadora: z
      .string()
      .min(1, { message: 'cnpj_operadora é obrigatório' }),
    propostas: z
      .array(
        z.number().int({
          message: 'Cada item de propostas deve ser um número inteiro',
        }),
      )
      .max(50, { message: 'propostas deve ter no máximo 50 itens' })
      .optional(),
    data_inicio: z
      .string()
      .regex(regexData, {
        message: 'data_inicio deve estar no formato YYYY-MM-DD',
      })
      .optional(),
    data_fim: z
      .string()
      .regex(regexData, {
        message: 'data_fim deve estar no formato YYYY-MM-DD',
      })
      .optional(),
  })
  .refine((data) => data.cnpj_operadora === CNPJ_CONFIGURADO, {
    message: 'cnpj_operadora deve ser igual ao CNPJ configurado',
    path: ['cnpj_operadora'],
  })
  .refine(
    (data) => {
      if (data.data_inicio && data.data_fim) {
        return new Date(data.data_inicio) <= new Date(data.data_fim);
      }
      return true;
    },
    {
      message: 'data_inicio não pode ser maior que data_fim',
      path: ['data_inicio'],
    },
  );

export type ConsultaPropostaInput = z.infer<typeof consultaPropostaSchema>;
