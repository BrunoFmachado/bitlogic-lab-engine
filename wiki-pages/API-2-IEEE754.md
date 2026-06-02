# API 2 — Teste do endpoint POST /ieee754

## 1. Modelagem do Teste de API — Particionamento de Equivalência

### Endpoint

```text
POST /ieee754
```

### Objetivo

Validar o comportamento do endpoint responsável por converter números decimais para a representação IEEE 754 de 32 bits.

### Partições de Equivalência

| Índice | Partição | Descrição | Resultado Esperado |
|---|---|---|---|
| P1 | Número positivo válido | Valor decimal maior que zero | Conversão realizada com sinal 0 |
| P2 | Número negativo válido | Valor decimal menor que zero | Conversão realizada com sinal 1 |
| P3 | Valor zero | Valor igual a 0 | Conversão realizada com binário de 32 zeros |
| P4 | Valor ausente | Campo valor não informado | Campo valor é obrigatório |
| P5 | Valor inválido | Valor não numérico | Valor inválido |

### Casos de Teste

#### CT01 — Partição P1: número positivo válido

```json
{
  "valor": 0.5
}
```

Resultado esperado:

```text
200 — Conversão realizada com sinal 0
```

#### CT02 — Partição P2: número negativo válido

```json
{
  "valor": -3.14
}
```

Resultado esperado:

```text
200 — Conversão realizada com sinal 1
```

#### CT03 — Partição P3: valor zero

```json
{
  "valor": 0
}
```

Resultado esperado:

```text
200 — Conversão realizada com binario32 = 00000000000000000000000000000000
```

#### CT04 — Partição P4: valor ausente

```json
{}
```

Resultado esperado:

```text
400 — Campo valor é obrigatório
```

#### CT05 — Partição P5: valor inválido

```json
{
  "valor": "abc"
}
```

Resultado esperado:

```text
400 — Valor inválido. Informe um número decimal.
```

---

## 2. Documentação do Endpoint

### Endpoint

```text
POST /ieee754
```

### Descrição

Responsável por converter um número decimal em sua representação IEEE 754 de 32 bits, retornando sinal, expoente, mantissa e o binário completo.

### Headers

| Chave | Valor |
|---|---|
| Content-Type | application/json |

### Body

```json
{
  "valor": 0.5
}
```

### Campos

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| valor | number | Sim | Número decimal a ser convertido |

### Respostas

#### 200 — Conversão realizada com sucesso

```json
{
  "status": "sucesso",
  "valor": 0.5,
  "ieee754": {
    "sinal": "0",
    "expoente": "01111110",
    "mantissa": "00000000000000000000000",
    "binario32": "00111111000000000000000000000000"
  },
  "timestamp": "2026-06-01T22:20:00.000Z"
}
```

#### 400 — Campo valor é obrigatório

```json
{
  "status": "erro",
  "mensagem": "Campo valor é obrigatório",
  "codigoErro": "VALOR_AUSENTE",
  "timestamp": "2026-06-01T22:22:00.000Z"
}
```

#### 400 — Valor inválido

```json
{
  "status": "erro",
  "mensagem": "Valor inválido. Informe um número decimal.",
  "codigoErro": "VALOR_INVALIDO",
  "timestamp": "2026-06-01T22:23:00.000Z"
}
```

---

## 3. Implementação do Teste no Postman

### Requisição

```text
POST http://localhost:3000/ieee754
```

### Configuração

| Item | Valor |
|---|---|
| Método | POST |
| URL | http://localhost:3000/ieee754 |
| Header | Content-Type: application/json |
| Autenticação | Não aplicável |

### Scripts da aba Tests

#### CT01 — Decimal positivo válido

```javascript
pm.test("Status code deve ser 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Sinal deve ser 0", function () {
    const json = pm.response.json();
    pm.expect(json.ieee754.sinal).to.eql("0");
});

pm.test("Resposta contém campos IEEE 754", function () {
    const json = pm.response.json();
    pm.expect(json.ieee754).to.have.property("expoente");
    pm.expect(json.ieee754).to.have.property("mantissa");
    pm.expect(json.ieee754).to.have.property("binario32");
});
```

#### CT04 — Valor ausente

```javascript
pm.test("Status code deve ser 400", function () {
    pm.response.to.have.status(400);
});

pm.test("Mensagem de valor obrigatório", function () {
    const json = pm.response.json();
    pm.expect(json.mensagem).to.eql("Campo valor é obrigatório");
});
```

Arquivo da coleção Postman:

```text
postman/BitLogic-Lab-API.postman_collection.json
```

---

## 4. Relatório de Execução

### Ambiente de Testes

| Item | Valor |
|---|---|
| Ferramenta | Postman |
| Ambiente | Localhost |
| Base URL | http://localhost:3000 |
| Endpoint | POST /ieee754 |
| Data de execução | 01/06/2026 |

### Resultado dos Casos de Teste

| Caso de Teste | Resultado Esperado | Resultado Obtido | Status |
|---|---|---|---|
| CT01 — Decimal positivo | 200 — sinal 0 | 200 — sinal 0 | Aprovado |
| CT02 — Decimal negativo | 200 — sinal 1 | 200 — sinal 1 | Aprovado |
| CT03 — Valor zero | 200 — binário com 32 zeros | 200 — binário com 32 zeros | Aprovado |
| CT04 — Valor ausente | 400 — Campo valor é obrigatório | 400 — Campo valor é obrigatório | Aprovado |
| CT05 — Valor inválido | 400 — Valor inválido | 400 — Valor inválido | Aprovado |

### Evidência — CT01

```json
{
  "status": "sucesso",
  "valor": 0.5,
  "ieee754": {
    "sinal": "0",
    "expoente": "01111110",
    "mantissa": "00000000000000000000000",
    "binario32": "00111111000000000000000000000000"
  },
  "timestamp": "2026-06-01T22:20:00.000Z"
}
```

### Evidência — CT04

```json
{
  "status": "erro",
  "mensagem": "Campo valor é obrigatório",
  "codigoErro": "VALOR_AUSENTE",
  "timestamp": "2026-06-01T22:22:00.000Z"
}
```

### Resumo

| Total de Testes | Aprovados | Reprovados |
|---:|---:|---:|
| 5 | 5 | 0 |

### Conclusão

Os testes executados apresentaram conformidade com o comportamento esperado do endpoint `POST /ieee754`, sem divergências entre o resultado esperado e o resultado obtido.
