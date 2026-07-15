import request from 'supertest';
import app from '../app';

const CNPJ_VALIDO = '12345678000190';

describe ('Testes Técnicos - API de Consulta de Propostas', () => {
  test ('Deve retornar propostas filtradas por IDs específicos com retcode 0', async () => {
    const response = await request(app)
      .post('/propostas')
      .send({
        cnpj_operadora: CNPJ_VALIDO,
        propostas: [1001],
      });

    expect(response.status).toBe(200);
    expect(response.body.retcode).toBe(0);
    expect(response.body.data.length).toBe(1);
    expect(response.body.data[0].propostaID).toBe(1001);
  });

  test ('Deve filtrar propostas corretamente pelo intervalo de datas', async () => {
    const response = await request(app).post('/propostas').send({
      cnpj_operadora: CNPJ_VALIDO,
      data_inicio: '2026-07-01',
      data_fim: '2026-07-10',
    });

    expect(response.status).toBe(200);
    expect(response.body.data.length).toBe(1);
    expect(response.body.data[0].propostaID).toBe(1001);
  });

  test ('Deve retornar erro se cnpj_operadora não for fornecido', async () => {
    const response = await request(app)
      .post('/propostas')
      .send({
        propostas: [1001],
      });

    expect(response.status).toBe(400);
    expect(response.body.retcode).toBe(-1);
  });

  test ('Deve retornar mensagem "CNPJ invalido" se o CNPJ for diferente do configurado', async () => {
    const response = await request(app).post('/propostas').send({
      cnpj_operadora: '00000000000000',
    });

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('CNPJ invalido');
  });

  test ('Deve falhar se o campo propostas não for enviado como um array', async () => {
    const response = await request(app).post('/propostas').send({
      cnpj_operadora: CNPJ_VALIDO,
      propostas: '1001',
    });

    expect(response.status).toBe(400);
    expect(response.body.retcode).toBe(-1);
  });

  test ('Deve falhar se o array de propostas contiver números fracionados', async () => {
    const response = await request(app)
      .post('/propostas')
      .send({
        cnpj_operadora: CNPJ_VALIDO,
        propostas: [1001.5],
      });

    expect(response.status).toBe(400);
  });

  test ('Deve retornar erro se o formato da data estiver incorreto', async () => {
    const response = await request(app).post('/propostas').send({
      cnpj_operadora: CNPJ_VALIDO,
      data_inicio: '01/07/2026',
    });

    expect(response.status).toBe(400);
  });

  test ('Deve retornar erro se data_inicio for cronologicamente maior que data_fim', async () => {
    const response = await request(app).post('/propostas').send({
      cnpj_operadora: CNPJ_VALIDO,
      data_inicio: '2026-07-31',
      data_fim: '2026-07-01',
    });

    expect(response.status).toBe(400);
  });

  test ('Deve calcular perfeitamente o IMC e a Idade baseados na data alvo 2026-07-08', async () => {
    const response = await request(app)
      .post('/propostas')
      .send({
        cnpj_operadora: CNPJ_VALIDO,
        propostas: [1001],
      });

    const beneficiarios = response.body.data[0].metadados.beneficiarios;

    const maria = beneficiarios.find((b: any) => b.nome === 'Maria Silva');
    expect(maria.idade).toBe(36);
    expect(maria.imc).toBe(24.22);
  });

  test ('Deve retornar um array vazio na chave data caso nenhum filtro coincida', async () => {
    const response = await request(app)
      .post('/propostas')
      .send({
        cnpj_operadora: CNPJ_VALIDO,
        propostas: [9999],
      });

    expect(response.status).toBe(200);
    expect(response.body.retcode).toBe(0);
    expect(response.body.data).toEqual([]);
  });
});
