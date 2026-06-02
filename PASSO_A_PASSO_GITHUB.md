# Passo a passo para subir no GitHub

## 1. Criar o repositório no GitHub

Crie um repositório chamado:

```text
bitlogic-lab-engine
```

## 2. Subir os arquivos

Dentro da pasta do projeto:

```bash
git init
git add .
git commit -m "Adiciona projeto individual de testes de API e interface"
git branch -M main
git remote add origin https://github.com/brunomachado2905/bitlogic-lab-engine.git
git push -u origin main
```

## 3. Criar as páginas da Wiki

No GitHub, entre em:

```text
Wiki > New Page
```

Crie as páginas:

```text
API-1-Logic-Gate
API-2-IEEE754
Interface-1-Logic-Gate
Interface-2-IEEE754
```

Copie o conteúdo dos arquivos da pasta:

```text
wiki-pages/
```

## 4. Rodar o projeto

```bash
npm install
npm start
```

## 5. Rodar os testes de interface

```bash
pip install -r requirements.txt

robot -d test-results/logic-gate tests/robot/logic_gate.robot
robot -d test-results/ieee754 tests/robot/ieee754.robot
```

## 6. Subir os relatórios Robot gerados

```bash
git add test-results
git commit -m "Adiciona evidências dos testes automatizados de interface"
git push
```
