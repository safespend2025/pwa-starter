# PWA Starter (Gratis)

Este proyecto es una PWA lista para desplegar en **Cloudflare Pages** (gratis). Incluye:
- `manifest.json` para instalación como app.
- `sw.js` (Service Worker) con caché offline básico.
- `index.html` + `app.js` ejemplo.

---

## 1) Probar localmente
Con Python:
```bash
python3 -m http.server 8080
```
Abre http://localhost:8080 en el navegador. En Safari iOS: comparte → “Añadir a pantalla de inicio”.

> Si cambias `sw.js`, actualiza con Shift+Reload o borra caché del sitio para ver cambios.

---

## 2) Desplegar gratis en Cloudflare Pages
1. Crea un repo en GitHub y sube estos archivos.
2. En https://dash.cloudflare.com → **Pages** → **Create a project** → **Connect to Git**.
3. Selecciona el repo. Build command: *(vacío)*. Output directory: `/` (raíz).
4. Deploy.

Tu app quedará en `https://<tu-proyecto>.pages.dev` (puedes añadir dominio propio si quieres).

---

## 3) Restringir acceso para solo tú (Cloudflare Access - Zero Trust)
Gratis para pocos usuarios.
1. Ve a **Zero Trust** (https://one.dash.cloudflare.com).
2. **Access** → **Applications** → **Add an application** → **Self-hosted**.
3. **Application domain**: tu URL de Pages (ej. `miapp.pages.dev`).
4. **Policies**: “Allow” con **Include → Emails → tu_correo@dominio.com**.
5. Elige método de login (One-Time Pin por email está bien).
6. Guarda. Listo: al entrar a la URL, solo tú podrás pasar.

---

## (Alternativa) Firebase Hosting + Firebase Auth
Si prefieres Firebase (plan gratuito):
1. Crea un proyecto en https://console.firebase.google.com.
2. **Hosting** → **Get started** → sigue los pasos con `firebase-tools`.
3. **Authentication** → Habilita proveedor (p. ej. Correo/Contraseña o Google) y limita la app para solo tu cuenta.
4. Añade un “auth gate” simple en el cliente (ej. ocultar la UI hasta que `onAuthStateChanged` confirme tu usuario).

---

## Estructura
```
/index.html
/app.js
/sw.js
/manifest.json
/icons/icon-192.png
/icons/icon-512.png
_headers       (opcional para Cloudflare Pages)
```

## Personaliza
- Cambia nombre e íconos en `manifest.json`.
- Edita `index.html` y `app.js` con tu lógica.
- Ajusta la lista `PRECACHE` en `sw.js` si agregas archivos.
