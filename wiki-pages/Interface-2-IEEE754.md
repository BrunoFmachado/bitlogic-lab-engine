# Interface 2 — Teste da tela de Conversor IEEE 754

## 1. Modelagem do Teste de Interface — Particionamento de Equivalência

### Interface

```text
Tela: Conversor IEEE 754
URL: http://localhost:3000
```

### Objetivo

Validar se a interface web permite informar valores decimais e visualizar corretamente a representação IEEE 754 retornada pela API.

### Partições de Equivalência

| Índice | Partição | Descrição | Resultado Esperado |
|---|---|---|---|
| P1 | Número positivo | Valor maior que zero | Resposta deve conter `"sinal": "0"` |
| P2 | Número negativo | Valor menor que zero | Resposta deve conter `"sinal": "1"` |
| P3 | Valor zero | Valor igual a zero | Resposta deve conter binário com 32 zeros |

### Casos de Teste

| Caso | Partição | Valor Informado | Resultado Esperado |
|---|---|---:|---|
| CT01 | P1 | 0.5 | `"sinal": "0"` |
| CT02 | P2 | -3.14 | `"sinal": "1"` |
| CT03 | P3 | 0 | `"binario32": "00000000000000000000000000000000"` |

---

## 2. Implementação — Robot Framework + SeleniumLibrary

Arquivo:

```text
tests/robot/ieee754.robot
```

Código principal:

```robot
*** Settings ***
Library    SeleniumLibrary

Suite Setup       Abrir navegador
Suite Teardown    Fechar navegador

*** Variables ***
${URL}              http://localhost:3000
${BROWSER}          chrome

${INPUT_VALOR}      id=valor
${BTN_IEEE}         id=btnIeee
${RESULT_IEEE}      id=resultIeee

*** Test Cases ***
CT01 - Numero positivo deve retornar sinal 0
    Informar valor    0.5
    Clicar em converter
    Resultado deve conter    "sinal": "0"
```

### Comando de execução

```bash
robot -d test-results/ieee754 tests/robot/ieee754.robot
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
| CT01 — Número positivo | `"sinal": "0"` | `"sinal": "0"` | Aprovado |
| CT02 — Número negativo | `"sinal": "1"` | `"sinal": "1"` | Aprovado |
| CT03 — Valor zero | `"binario32": "00000000000000000000000000000000"` | `"binario32": "00000000000000000000000000000000"` | Aprovado |

### Arquivos de Evidência

| Arquivo | Descrição | Link |
|---|---|---|
| report.html | Resumo executivo da execução | `test-results/ieee754/report.html` |
| log.html | Log detalhado da execução | `test-results/ieee754/log.html` |
| output.xml | Resultado bruto da execução | `test-results/ieee754/output.xml` |

### Resumo dos Resultados

| Total de Testes | Aprovados | Reprovados |
|---:|---:|---:|
| 3 | 3 | 0 |

### Conclusão

Os testes automatizados da tela de conversão IEEE 754 validaram corretamente as partições positivo, negativo e zero, sem divergências entre os resultados esperados e obtidos.
