import { propostasMock, PropostaMock } from '../mock/propostas.mock';
import { ConsultaPropostaInput } from '../schemas/proposta.schema';

export class PropostaService {
  public consultar(filtros: ConsultaPropostaInput) {
    let propostasFiltradas = [...propostasMock];

    if (filtros.propostas && filtros.propostas.length > 0) {
      propostasFiltradas = propostasFiltradas.filter((p) =>
        filtros.propostas!.includes(p.propostaID),
      );
    }

    if (filtros.data_inicio) {
      const dataInicioFiltrar = new Date(filtros.data_inicio);
      propostasFiltradas = propostasFiltradas.filter((p) => {
        const dataCriacaoApenas = new Date(p.datacriacao.split(' ')[0]);
        return dataCriacaoApenas >= dataInicioFiltrar;
      });
    }

    if (filtros.data_fim) {
      const dataFimFiltrar = new Date(filtros.data_fim);
      propostasFiltradas = propostasFiltradas.filter((p) => {
        const dataCriacaoApenas = new Date(p.datacriacao.split(' ')[0]);
        return dataCriacaoApenas <= dataFimFiltrar;
      });
    }

    return propostasFiltradas.map((p) => this.formatarRespostaProposta(p));
  }

  private formatarRespostaProposta(proposta: PropostaMock) {
    const DATA_FIXA_ALVO = new Date('2026-07-08');

    const beneficiariosFormatados = proposta.beneficiarios_dados.map((b) => {
      const dataNasc = new Date(b.data_nascimento);
      let idade = DATA_FIXA_ALVO.getFullYear() - dataNasc.getFullYear();
      const comparaMes = DATA_FIXA_ALVO.getMonth() - dataNasc.getMonth();
      const comparaDia = DATA_FIXA_ALVO.getDate() - dataNasc.getDate();

      if (comparaMes < 0 || (comparaMes === 0 && comparaDia < 0)) {
        idade--;
      }

      const imcRaw = b.peso / (b.altura * b.altura);
      const imc = parseFloat(imcRaw.toFixed(2));

      return {
        nome: b.nome,
        cpf: b.cpf,
        idade,
        imc,
      };
    });

    return {
      propostaID: proposta.propostaID,
      oper_propnum: proposta.oper_propnum,
      contrato: proposta.contrato,
      tipo_proposta: proposta.tipo_proposta,
      produto: proposta.produto,
      beneficiarios: proposta.beneficiarios,
      status: proposta.status,
      contratante: {
        cpf: proposta.contratante_cpf,
        cnpj: proposta.contratante_cnpj,
        nome: proposta.contratante_nome,
        email: proposta.contratante_email,
      },
      total_valor: proposta.total_valor,
      datacriacao: proposta.datacriacao,
      datamodificacao: proposta.datamodificacao,
      metadados: {
        beneficiarios: beneficiariosFormatados,
      },
    };
  }
}
