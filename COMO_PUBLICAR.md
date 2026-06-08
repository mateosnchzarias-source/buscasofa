# Cómo publicar y ejecutar Buscasofa

## 1. Publicar en tu GitHub (repositorio público)
El repositorio ya está inicializado con un commit. Solo tienes que enlazar tu repo y subirlo:

```bash
# crea antes un repositorio PÚBLICO vacío en github.com (p. ej. "buscasofa")
git remote add origin https://github.com/<TU_USUARIO>/buscasofa.git
git branch -M main
git push -u origin main
```

Sustituye `<TU_USUARIO>` por tu usuario de GitHub y actualiza el enlace en el documento Word.

## 2. Ejecutar la aplicación
Servidor (en el repo buscasofa-server):
```bash
npm install
npm run dev          # http://localhost:4000
```
Aplicación (este repo):
```bash
npm install
npm run dev          # http://localhost:5173
```

## 3. Ejecutar las pruebas
```bash
npx cypress open     # modo interactivo
npx cypress run      # modo headless
```
Las pruebas de usuarios (registro/login) requieren el servidor en ejecución.
