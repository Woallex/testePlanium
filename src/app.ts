import express from 'express';
import { PropostaController } from './controller/proposta.controller';

const app = express();
app.use(express.json());

const propostaController = new PropostaController();

app.post('/propostas', propostaController.consultarPropostas);

export default app;
