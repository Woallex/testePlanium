import { Request, Response } from 'express';
import { consultaPropostaSchema } from '../schemas/proposta.schema';
import { PropostaService } from '../services/proposta.service';

export class PropostaController {
  private propostaService: PropostaService;

  constructor() {
    this.propostaService = new PropostaService();
  }

  public consultarPropostas = async (
    req: Request,
    res: Response,
  ): Promise<void> => {
    const result = consultaPropostaSchema.safeParse(req.body);

    if (!result.success) {
      const errorsList = result.error.issues.map((err) => err.message);

      const erroCnpj = result.error.issues.some((err) =>
        err.message.includes('CNPJ configurado'),
      );
      const mensagemPrincipal = erroCnpj
        ? 'CNPJ invalido'
        : 'Dados de entrada invalidos';

      res.status(400).json({
        retcode: -1,
        message: mensagemPrincipal,
        errors: errorsList,
      });
      return;
    }

    try {
      const data = this.propostaService.consultar(result.data);
      res.status(200).json({
        retcode: 0,
        message: 'OK',
        data,
      });
    } catch (error) {
      res.status(500).json({
        retcode: -1,
        message: 'Erro interno no servidor',
      });
    }
  };
}
