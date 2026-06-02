const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function isValidBit(value) {
  return value === 0 || value === 1;
}

// ─────────────────────────────────────────────
// POST /logic-gate
// Processa portas lógicas digitais.
// Body esperado:
// { "gate": "AND"|"OR"|"NOT"|"XOR", "a": 0|1, "b": 0|1 }
// Para NOT, somente a entrada A é obrigatória.
// ─────────────────────────────────────────────
app.post('/logic-gate', (req, res) => {
  const { gate, a, b } = req.body;
  const validGates = ['AND', 'OR', 'NOT', 'XOR'];
  const normalizedGate = typeof gate === 'string' ? gate.toUpperCase() : '';

  if (!normalizedGate || !validGates.includes(normalizedGate)) {
    return res.status(400).json({
      status: 'erro',
      mensagem: 'Porta lógica inválida',
      codigoErro: 'GATE_INVALIDA',
      timestamp: new Date().toISOString()
    });
  }

  if (!isValidBit(a)) {
    return res.status(400).json({
      status: 'erro',
      mensagem: 'Entrada A inválida. Use 0 ou 1.',
      codigoErro: 'ENTRADA_A_INVALIDA',
      timestamp: new Date().toISOString()
    });
  }

  if (normalizedGate !== 'NOT' && !isValidBit(b)) {
    return res.status(400).json({
      status: 'erro',
      mensagem: 'Entrada B inválida. Use 0 ou 1.',
      codigoErro: 'ENTRADA_B_INVALIDA',
      timestamp: new Date().toISOString()
    });
  }

  let saida;

  switch (normalizedGate) {
    case 'AND':
      saida = a & b;
      break;
    case 'OR':
      saida = a | b;
      break;
    case 'NOT':
      saida = a === 1 ? 0 : 1;
      break;
    case 'XOR':
      saida = a ^ b;
      break;
    default:
      saida = null;
  }

  return res.status(200).json({
    status: 'sucesso',
    gate: normalizedGate,
    entradas: normalizedGate === 'NOT' ? { a } : { a, b },
    saida,
    timestamp: new Date().toISOString()
  });
});

// ─────────────────────────────────────────────
// POST /ieee754
// Converte um número decimal para representação IEEE 754 de 32 bits.
// Body esperado:
// { "valor": number }
// ─────────────────────────────────────────────
app.post('/ieee754', (req, res) => {
  const { valor } = req.body;

  if (valor === undefined || valor === null || valor === '') {
    return res.status(400).json({
      status: 'erro',
      mensagem: 'Campo valor é obrigatório',
      codigoErro: 'VALOR_AUSENTE',
      timestamp: new Date().toISOString()
    });
  }

  if (typeof valor !== 'number' || Number.isNaN(valor)) {
    return res.status(400).json({
      status: 'erro',
      mensagem: 'Valor inválido. Informe um número decimal.',
      codigoErro: 'VALOR_INVALIDO',
      timestamp: new Date().toISOString()
    });
  }

  const buffer = Buffer.allocUnsafe(4);
  buffer.writeFloatBE(valor, 0);

  const binario32 = buffer.readUInt32BE(0).toString(2).padStart(32, '0');
  const sinal = binario32[0];
  const expoente = binario32.slice(1, 9);
  const mantissa = binario32.slice(9);

  return res.status(200).json({
    status: 'sucesso',
    valor,
    ieee754: {
      sinal,
      expoente,
      mantissa,
      binario32
    },
    timestamp: new Date().toISOString()
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`BitLogic Lab Engine rodando em http://localhost:${PORT}`);
});
