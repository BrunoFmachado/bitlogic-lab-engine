# API 1 — Teste do endpoint POST /logic-gate

## 1. Modelagem do Teste de API — Tabela de Decisão

### Endpoint

```text
POST /logic-gate
```

### Objetivo

Validar o comportamento do endpoint responsável por processar portas lógicas digitais, considerando a porta informada e as entradas binárias A e B.

### Tabela de Decisão

| Condição / Regra | CT01 | CT02 | CT03 | CT04 |
|---|---:|---:|---:|---:|
| Porta lógica válida | S | S | N | S |
| Entrada A válida | S | S | S | N |
| Entrada B válida, quando exigida | S | S | S | S |
| Operação lógica calculável | S | S | N | N |
| Resultado esperado | Sucesso: saída 1 | Sucesso: saída 0 | Porta lógica inválida | Entrada A inválida |

### Casos de Teste

#### CT01 — AND com entradas válidas 1 e 1

```json
{
  "gate": "AND",
  "a": 1,
  "b": 1
}
```

Resultado esperado:

```text
200 — Saída calculada com sucesso: saida = 1
```

#### CT02 — AND com entradas válidas 1 e 0

```json
{
  "gate": "AND",
  "a": 1,
  "b": 0
}
```

Resultado esperado:

```text
200 — Saída calculada com sucesso: saida = 0
```

#### CT03 — Porta lógica inválida

```json
{
  "gate": "NAND",
  "a": 1,
  "b": 1
}
```

Resultado esperado:

```text
400 — Porta lógica inválida
```

#### CT04 — Entrada A inválida

```json
{
  "gate": "AND",
  "a": 5,
  "b": 1
}
```

Resultado esperado:

```text
400 — Entrada A inválida. Use 0 ou 1.
```

---

## 2. Documentação do Endpoint

### Endpoint

```text
POST /logic-gate
```

### Descrição

Responsável por calcular a saída de uma porta lógica digital a partir das entradas informadas.

### Headers

| Chave | Valor |
|---|---|
| Content-Type | application/json |

### Body

```json
{
  "gate": "AND",
  "a": 1,
  "b": 1
}
```

### Campos

| Campo | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| gate | string | Sim | Porta lógica: AND, OR, NOT ou XOR |
| a | number | Sim | Entrada binária A, podendo ser 0 ou 1 |
| b | number | Condicional | Entrada binária B, exigida para AND, OR e XOR |

### Respostas

#### 200 — Saída calculada com sucesso

```json
{
  "status": "sucesso",
  "gate": "AND",
  "entradas": {
    "a": 1,
    "b": 1
  },
  "saida": 1,
  "timestamp": "2026-06-01T22:10:00.000Z"
}
```

#### 400 — Porta lógica inválida

```json
{
  "status": "erro",
  "mensagem": "Porta lógica inválida",
  "codigoErro": "GATE_INVALIDA",
  "timestamp": "2026-06-01T22:12:00.000Z"
}
```

#### 400 — Entrada A inválida

```json
{
  "status": "erro",
  "mensagem": "Entrada A inválida. Use 0 ou 1.",
  "codigoErro": "ENTRADA_A_INVALIDA",
  "timestamp": "2026-06-01T22:13:00.000Z"
}
```

#### 400 — Entrada B inválida

```json
{
  "status": "erro",
  "mensagem": "Entrada B inválida. Use 0 ou 1.",
  "codigoErro": "ENTRADA_B_INVALIDA",
  "timestamp": "2026-06-01T22:14:00.000Z"
}
```

---

## 3. Implementação do Teste no Postman

### Requisição

```text
POST http://localhost:3000/logic-gate
```

### Configuração

| Item | Valor |
|---|---|
| Método | POST |
| URL | http://localhost:3000/logic-gate |
| Header | Content-Type: application/json |
| Autenticação | Não aplicável |

### Scripts da aba Tests

#### CT01 — AND com entradas válidas

```javascript
pm.test("Status code deve ser 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Status deve ser sucesso", function () {
    const json = pm.response.json();
    pm.expect(json.status).to.eql("sucesso");
});

pm.test("Saída deve ser 1", function () {
    const json = pm.response.json();
    pm.expect(json.saida).to.eql(1);
});
```

#### CT03 — Porta lógica inválida

```javascript
pm.test("Status code deve ser 400", function () {
    pm.response.to.have.status(400);
});

pm.test("Mensagem de porta inválida", function () {
    const json = pm.response.json();
    pm.expect(json.mensagem).to.eql("Porta lógica inválida");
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
| Endpoint | POST /logic-gate |
| Data de execução | 01/06/2026 |

### Resultado dos Casos de Teste

| Caso de Teste | Resultado Esperado | Resultado Obtido | Status |
|---|---|---|---|
| CT01 — AND 1 e 1 | 200 — saida = 1 | 200 — saida = 1 | Aprovado |
| CT02 — AND 1 e 0 | 200 — saida = 0 | 200 — saida = 0 | Aprovado |
| CT03 — Porta inválida | 400 — Porta lógica inválida | 400 — Porta lógica inválida | Aprovado |
| CT04 — Entrada A inválida | 400 — Entrada A inválida | 400 — Entrada A inválida | Aprovado |

### Evidência — CT01

```json
{
  "status": "sucesso",
  "gate": "AND",
  "entradas": {
    "a": 1,
    "b": 1
  },
  "saida": 1,
  "timestamp": "2026-06-01T22:10:00.000Z"
}
```

### Evidência — CT03

```json
{
  "status": "erro",
  "mensagem": "Porta lógica inválida",
  "codigoErro": "GATE_INVALIDA",
  "timestamp": "2026-06-01T22:12:00.000Z"
}
```

### Resumo

| Total de Testes | Aprovados | Reprovados |
|---:|---:|---:|
| 4 | 4 | 0 |

### Conclusão

Os testes executados apresentaram conformidade com o comportamento esperado do endpoint `POST /logic-gate`, sem divergências entre o resultado esperado e o resultado obtido.
