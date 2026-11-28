# MZ AI PRO — Frontend

Frontend independente do projeto MZ AI PRO.

## Conteúdo
- `index.html` — estrutura da aplicação
- `styles.css` — interface dark pure black
- `app.js` — interações do frontend
- `assets/mpesa-mark.svg` — elemento visual M-Pesa

## Executar localmente

Na pasta `mz-ai-pro-frontend`, execute:

```bash
python -m http.server 8080
```

Depois abra http://localhost:8080.

Também pode usar a extensão Live Server no VS Code.

## Publicar no GitHub

1. Crie um repositório no GitHub.
2. Extraia este ZIP.
3. Envie o conteúdo desta pasta para a raiz do repositório (incluindo `index.html`, `styles.css`, `app.js`, `assets/` e este README).

## Importante
Este pacote contém apenas o frontend. A autenticação Google, a IA e os pagamentos dependem do backend e das credenciais/serviços externos. O visual M-Pesa não significa que os pagamentos já estejam ligados. Não coloque chaves secretas no frontend.
