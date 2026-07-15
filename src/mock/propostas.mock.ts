export interface BeneficiarioMock {
  nome: string;
  cpf: string;
  data_nascimento: string;
  peso: number;
  altura: number;
}

export interface PropostaMock {
  propostaID: number;
  oper_propnum: string;
  contrato: string;
  tipo_proposta: string;
  produto: string;
  beneficiarios: number;
  status: string;
  contratante_cpf: string | null;
  contratante_cnpj: string | null;
  contratante_nome: string;
  contratante_email: string;
  total_valor: number;
  datacriacao: string;
  datamodificacao: string;
  beneficiarios_dados: BeneficiarioMock[];
}

export const propostasMock: PropostaMock[] = [
  {
    propostaID: 1001,
    oper_propnum: 'PROP-1001',
    contrato: 'CTR-001',
    tipo_proposta: 'adesao',
    produto: 'Plano Empresarial',
    beneficiarios: 2,
    status: 'assinada',
    contratante_cpf: null,
    contratante_cnpj: '11222333000144',
    contratante_nome: 'Empresa Exemplo LTDA',
    contratante_email: 'contato@empresa.com.br',
    total_valor: 599.9,
    datacriacao: '2026-07-05 14:20:00',
    datamodificacao: '2026-07-06 09:10:00',
    beneficiarios_dados: [
      {
        nome: 'Maria Silva',
        cpf: '11122233344',
        data_nascimento: '1990-03-10',
        peso: 70,
        altura: 1.7,
      },
      {
        nome: 'Joao Silva',
        cpf: '55566677788',
        data_nascimento: '2015-08-20',
        peso: 35,
        altura: 1.35,
      },
    ],
  },
  {
    propostaID: 1002,
    oper_propnum: 'PROP-1002',
    contrato: 'CTR-002',
    tipo_proposta: 'individual',
    produto: 'Plano Individual',
    beneficiarios: 1,
    status: 'pendente',
    contratante_cpf: '99988877766',
    contratante_cnpj: null,
    contratante_nome: 'Carlos Souza',
    contratante_email: 'carlos@email.com',
    total_valor: 249.9,
    datacriacao: '2026-06-20 10:00:00',
    datamodificacao: '2026-06-21 12:30:00',
    beneficiarios_dados: [
      {
        nome: 'Carlos Souza',
        cpf: '99988877766',
        data_nascimento: '1985-11-02',
        peso: 82,
        altura: 1.78,
      },
    ],
  },
  {
    propostaID: 1003,
    oper_propnum: 'PROP-1003',
    contrato: 'CTR-003',
    tipo_proposta: 'empresarial',
    produto: 'Plano PME',
    beneficiarios: 3,
    status: 'assinada',
    contratante_cpf: null,
    contratante_cnpj: '99888777000155',
    contratante_nome: 'Clinica Teste LTDA',
    contratante_email: 'admin@clinicateste.com.br',
    total_valor: 899.9,
    datacriacao: '2026-07-15 08:45:00',
    datamodificacao: '2026-07-15 16:00:00',
    beneficiarios_dados: [],
  },
];
