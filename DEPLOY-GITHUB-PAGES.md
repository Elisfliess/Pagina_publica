# Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie o conteúdo desta pasta (na raiz do repositório):
   ```bash
   git init && git add . && git commit -m "Frontend Compasso"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```
2. No GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. O workflow `.github/workflows/deploy.yml` roda a cada push na `main`.
   O site fica em `https://SEU_USUARIO.github.io/SEU_REPO/`.

O app roda em **modo demonstração** (dados fictícios, sem backend), com rotas por hash (`#/...`),
então não há problema de 404 ao recarregar a página.

Alternativa sem Actions: envie o conteúdo da pasta `dist/` (do zip `compasso-dist.zip`) para uma branch
e escolha-a em Settings → Pages → Deploy from a branch.
