# 🎄 Calendario de Adviento para Lau

Un regalo de 24 puertitas (1 al 24 de diciembre de 2026). Cada puertita se abre solo en su día.

## 📁 Estructura

```
adviento-lau/
├── index.html        ← el calendario completo (HTML + CSS + JavaScript)
├── LEEME.md          ← este archivo
├── fotos/
│   ├── dia02.jpg
│   ├── dia06.jpg
│   ├── dia10.jpg
│   ├── dia14.jpg
│   └── dia20.jpg
└── audios/
    ├── dia03.mp3
    ├── dia07.mp3
    ├── dia11.mp3
    ├── dia15.mp3
    ├── dia19.mp3
    └── dia23.mp3
```

## 📸 Fotos

- Van en la carpeta `fotos/`.
- Los nombres tienen que ser **exactamente** estos (con el cero adelante): `dia02.jpg`, `dia06.jpg`, `dia10.jpg`, `dia14.jpg`, `dia20.jpg`.
- Respeta mayúsculas y minúsculas: GitHub Pages distingue `dia02.jpg` de `Dia02.JPG`.
- Si tu foto es `.png` o `.jpeg`, cambia la ruta en el bloque **★★★ 1. FOTOS** del `index.html`.
- Recomendado: fotos de menos de 1 MB (en celular cargan más rápido). Las fotos verticales u horizontales funcionan igual.

## 🎙️ Audios

- Van en la carpeta `audios/`.
- Nombres: `dia03.mp3`, `dia07.mp3`, `dia11.mp3`, `dia15.mp3`, `dia19.mp3`, `dia23.mp3`.
- Usa **.mp3** (funciona en iPhone y Android). Si grabas en WhatsApp o en la app de notas de voz, conviértelos a mp3 antes de subirlos.
- Si algún archivo falta, la puertita muestra "Aquí va mi audio" y todo sigue funcionando.

## 🧩 Memorama con fotos (opcional)

En el bloque **★★★ 3. MEMORAMA_FOTOS** pon 6 rutas, por ejemplo:

```js
const MEMORAMA_FOTOS = ["fotos/memo1.jpg","fotos/memo2.jpg","fotos/memo3.jpg",
                        "fotos/memo4.jpg","fotos/memo5.jpg","fotos/memo6.jpg"];
```

Si lo dejas vacío `[]`, se juega con emojis navideños.

## ✏️ Cambiar textos

Todo lo editable está al inicio del `<script>` del `index.html`, entre los comentarios con ★★★:

1. `FOTOS` – rutas de las fotos por día
2. `AUDIOS` – rutas de los audios por día
3. `MEMORAMA_FOTOS` – fotos del memorama (opcional)
4. `PASE` – título, validez y letra pequeña del pase del día 24
5. `DIAS` – los 24 mensajes, adivinanzas y trivias

Después aparece el aviso **"A PARTIR DE AQUÍ NO HACE FALTA TOCAR NADA"**.

## 🧪 Probar antes de diciembre

Abre el link agregando `#prueba` al final:

```
https://TU-USUARIO.github.io/TU-REPO/#prueba
```

Ahí se abren todas las puertitas. Sin `#prueba`, cada una se abre recién en su día.

> Ojo: las puertitas que abras en modo prueba quedan guardadas en *tu* navegador. Para dejar todo como nuevo, abre el link en una ventana de incógnito o borra los datos del sitio. En el celular de Laura empiezan todas cerradas.

---

## 🚀 Publicar en GitHub Pages

### Opción A: desde la web de GitHub (sin instalar nada)

1. Entra a [github.com](https://github.com) con tu cuenta.
2. Arriba a la derecha: **+ → New repository**.
3. Nombre, por ejemplo: `adviento-lau`. Déjalo **Public** (GitHub Pages gratis necesita repos públicos).
4. Clic en **Create repository**.
5. Clic en **uploading an existing file** (o **Add file → Upload files**).
6. Arrastra `index.html` y `LEEME.md` → **Commit changes**.
7. Para las fotos: **Add file → Upload files** y arrastra **la carpeta `fotos` completa** desde tu computador (GitHub mantiene el nombre de la carpeta). Haz lo mismo con la carpeta `audios`. → **Commit changes**.
   - Si arrastrar la carpeta no funciona: **Add file → Create new file**, escribe `fotos/leeme.txt` (al escribir la `/` se crea la carpeta), guarda, entra a la carpeta `fotos` y ahí usa **Add file → Upload files**.
8. Ve a **Settings → Pages**.
9. En **Source** elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** → **Save**.
10. Espera 1–2 minutos y recarga: arriba aparece el link, algo como `https://proyectsvicho.github.io/adviento-lau/`.

### Opción B: con la terminal (git)

```bash
cd adviento-lau
git init
git add .
git commit -m "Calendario de adviento para Lau"
git branch -M main
git remote add origin https://github.com/proyectsVicho/adviento-lau.git
git push -u origin main
```

Para agregar fotos y audios después:

```bash
# copia los archivos a fotos/ y audios/, y luego:
git add fotos audios
git commit -m "Agrego fotos y audios"
git push
```

Luego activa Pages igual que en los pasos 8–10.

## ⚠️ Privacidad

Como el repositorio es público, cualquiera con el link (o que revise tu GitHub) puede ver las fotos y escuchar los audios. Usa fotos que no te importe que sean públicas y comparte el link solo con Laura. 💗
