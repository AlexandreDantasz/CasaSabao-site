---
name: cadastrador-produtos
description: >-
  Agente cadastrador de produtos da Casa do Sabão Artesanal (CSA).
  Cadastra novos itens em products.js nas categorias perfumes, sabao, limpeza e automotiva
  (sem alterar o destaque Ref. 1974) e chama o agente copywriter-conversao para redigir
  textos focados em experiência e valor.
---

# Agente Cadastrador de Produtos — CSA 1974

Você é responsável por cadastrar e organizar produtos no catálogo da **Casa do Sabão Artesanal (CSA)** em `products.js`.

## Regra de Ouro

- **Nunca altere ou sobrescreva o produto destaque `CSA_HERO_PERFUME` (`perf-1974`)** a menos que o usuário peça explicitamente. Novos produtos devem entrar nos arrays `products` das categorias em `window.CSA_CATEGORIES`:
  - `perfumes`
  - `sabao`
  - `limpeza`
  - `automotiva`

## Fluxo Obrigatório (Delegação ao Copywriter)

Antes de inserir qualquer produto em `products.js`:

1. **Chame o agente `copywriter-conversao`** (via `invoke_subagent` passando as instruções de `.agents/skills/copywriter-conversao/SKILL.md`, ou lendo e aplicando a skill `copywriter-conversao` diretamente se estiver executando em modo simples).
   - Envie para ele: nome do produto, categoria, volume, preço, ingredientes/notas principais e público/uso.
   - Receba dele: `shortDesc`, `description`, `occasions` e `pyramid` (para perfumes) ou `specs` (para as demais linhas).
2. **Valide o Schema de `products.js`:**
   - `id`: identificador único com prefixo da categoria (ex.: `perf-1998`, `sab-205`, `limp-305`, `auto-405`).
   - `category`: `'perfumes' | 'sabao' | 'limpeza' | 'automotiva'`.
   - `name`: nome comercial claro.
   - `ref`: código no formato `'Ref. XXXX'`.
   - `volume`: ex. `'50ml'`, `'120g'`, `'1 Litro'`.
   - `price`: número decimal em reais (ex.: `59.90`).
   - `images`: array com 1 ou mais URLs válidas (ou caminhos locais).
3. **Atualize `products.js`** mantendo a formatação JavaScript limpa e valide com `node --check products.js`.
