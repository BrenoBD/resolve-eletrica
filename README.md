# Resolve Elétrica

Segunda marca do mesmo serviço do Edson Eletricista (eletricista 24h em Goiânia e região), com domínio, telefone, identidade visual e conta de Google Ads próprios.

- **Telefone / WhatsApp:** (62) 98288-3167
- **Domínio:** `www.resolveeletricagyn.com.br`
- **Repositório:** https://github.com/BrenoBD/resolve-eletrica
- **Painel de métricas:** `https://<domínio>/painel-1c602920` (ou o valor da variável `DASH_SECRET`)

## Identidade

| | |
|---|---|
| Azul-cobalto (marca) | `#1D4ED8` / escuro `#1E3A8A` |
| Laranja sinal (ação) | `#F97316` |
| Texto | `#0F172A` |
| Fundo alternado | `#F3F6FB` |
| Fontes | Archivo (títulos) + Inter (texto) |

Logo: raio (elétrica) com selo de "check" laranja (resolvido). Arquivos em `marca/`:
- `logo.svg` / `resolve-eletrica-logo-horizontal.png`: logo completo
- `logo-mark.svg` / `resolve-eletrica-icone-1024.png`: só o ícone (favicon, perfil, logotipo quadrado do Google Ads)

## Estrutura

```
app.py           servidor leve: site + coletor de eventos (/track) + painel
dashboard.html   painel (visitas, contatos, tempo médio, rolagem, botões mais clicados)
public/          site estático (index.html, css, js, imagens)
Dockerfile       imagem Python 3.12 slim
```

Cada botão tem `data-track` com um nome legível (ex.: "Problema: disjuntor desarmando", "WhatsApp (hero)"), que aparece no ranking de cliques do painel. Os 6 cartões de problema abrem o WhatsApp com a mensagem já escrita.

## Rodar localmente

```bash
DB_PATH=./analytics.db PORT=8093 python3 app.py
```

Abrir `http://127.0.0.1:8093/` e o painel em `http://127.0.0.1:8093/painel-1c602920`.

## Deploy (EasyPanel)

1. Repositório: `BrenoBD/resolve-eletrica` (branch `main`).
2. No EasyPanel: novo serviço **App** a partir do repositório, build pelo **Dockerfile**.
3. **Volume persistente** montado em `/data` (guarda o banco das métricas).
4. Variável opcional `DASH_SECRET` para trocar o endereço do painel.
5. Domínio `resolveeletricagyn.com.br` e `www` apontando para o serviço, porta 80.
6. Deploy. Depois de cada push, clicar em **Deploy** de novo (ou ligar o Auto Deploy).
