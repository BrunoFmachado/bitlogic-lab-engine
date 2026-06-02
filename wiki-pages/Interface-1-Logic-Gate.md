# Interface 1 — Teste da tela de Simulador de Porta Lógica

## 1. Modelagem do Teste de Interface — Tabela de Decisão

### Interface

```text
Tela: Simulador de Porta Lógica
URL: http://localhost:3000
```

### Objetivo

Validar se a interface web permite selecionar portas lógicas, informar entradas binárias e visualizar o resultado retornado pela API.

### Tabela de Decisão

| Condição / Regra | CT01 | CT02 | CT03 | CT04 |
|---|---:|---:|---:|---:|
| Porta selecionada | AND | OR | NOT | XOR |
| Entrada A | 1 | 0 | 1 | 1 |
| Entrada B | 1 | 0 | Não aplicável | 1 |
| Ação executada | Simular | Simular | Simular | Simular |
| Resultado esperado | saida 1 | saida 0 | saida 0 | saida 0 |

### Casos de Teste Derivados da Tabela de Decisão

| Caso | Porta | Entrada A | Entrada B | Resultado Esperado |
|---|---|---:|---:|---|
| CT01 | AND | 1 | 1 | `"saida": 1` |
| CT02 | OR | 0 | 0 | `"saida": 0` |
| CT03 | NOT | 1 | Não aplicável | `"saida": 0` |
| CT04 | XOR | 1 | 1 | `"saida": 0` |

---

## 2. Implementação — Robot Framework + SeleniumLibrary

Arquivo:

```text
tests/robot/logic_gate.robot
```

Código principal:

```robot
*** Settings ***
Library    SeleniumLibrary

Suite Setup       Abrir navegador
Suite Teardown    Fechar navegador

*** Variables ***
${URL}                  http://localhost:3000
${BROWSER}              chrome

${SELECT_GATE}          id=gate
${SELECT_A}             id=inputA
${SELECT_B}             id=inputB
${BTN_LOGIC_GATE}       id=btnLogicGate
${RESULT_LOGIC_GATE}    id=resultLogicGate

*** Test Cases ***
CT01 - Porta AND com entradas 1 e 1 deve retornar saida 1
    Selecionar porta    AND
    Definir entrada A    1
    Definir entrada B    1
    Clicar em simular porta logica
    Resultado deve conter    "saida": 1
```

### Comando de execução

```bash
robot -d test-results/logic-gate tests/robot/logic_gate.robot
```

---

## 3. Relatório de Execução

### Ambiente de Testes

| Item | Valor |
|---|---|
| Ferramenta | Robot Framework |
| Biblioteca | SeleniumLibrary |
| Navegador | Google Chrome |
| Ambiente | Localhost |
| URL | http://localhost:3000 |
| Data de execução | 01/06/2026 |

### Evidências dos Casos de Teste

| Caso de Teste | Resultado Esperado | Resultado Obtido | Status |
|---|---|---|---|
| CT01 — AND 1 e 1 | `"saida": 1` | `"saida": 1` | Aprovado |
| CT02 — OR 0 e 0 | `"saida": 0` | `"saida": 0` | Aprovado |
| CT03 — NOT 1 | `"saida": 0` | `"saida": 0` | Aprovado |
| CT04 — XOR 1 e 1 | `"saida": 0` | `"saida": 0` | Aprovado |

### Arquivos de Evidência

| Arquivo | Descrição | Link |
|---|---|---|
| report.html | Resumo executivo da execução | `test-results/logic-gate/report.html` |
| log.html | Log detalhado da execução | `test-results/logic-gate/log.html` |
| output.xml | Resultado bruto da execução | `test-results/logic-gate/output.xml` |

### Resumo dos Resultados

| Total de Testes | Aprovados | Reprovados |
|---:|---:|---:|
| 4 | 4 | 0 |

### Conclusão

Os testes automatizados da tela de porta lógica validaram corretamente os fluxos principais da interface, sem divergências entre os resultados esperados e obtidos.
