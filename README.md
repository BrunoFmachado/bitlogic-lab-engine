# BitLogic Lab Engine

Projeto individual para a disciplina de testes.

O projeto contém:

- 2 endpoints de API para testes com Postman;
- 2 telas web simples para testes automatizados com Robot Framework + SeleniumLibrary;
- coleção Postman pronta;
- scripts `.robot`;
- páginas de Wiki em Markdown prontas para copiar para a Wiki do GitHub.

## Como executar o projeto

```bash
npm install
npm start
```

A aplicação ficará disponível em:

```text
http://localhost:3000
```

## Endpoints

```text
POST /logic-gate
POST /ieee754
```

## Testes de API com Postman

Importe o arquivo:

```text
postman/BitLogic-Lab-API.postman_collection.json
```

## Testes de interface com Robot Framework

Instale as dependências:

```bash
pip install -r requirements.txt
```

Execute os testes:

```bash
robot -d test-results/logic-gate tests/robot/logic_gate.robot
robot -d test-results/ieee754 tests/robot/ieee754.robot
```

Depois da execução, subir para o GitHub os arquivos gerados:

```text
test-results/logic-gate/report.html
test-results/logic-gate/log.html
test-results/logic-gate/output.xml

test-results/ieee754/report.html
test-results/ieee754/log.html
test-results/ieee754/output.xml
```
