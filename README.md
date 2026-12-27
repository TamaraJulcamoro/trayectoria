# Ficha de Trayectoria Educativa del Estudiante — Anexo N° 3 (MINEDU)

Aplicación web lista para subir a **Vercel** que te permite registrar, ordenar e imprimir/exportar a PDF el **Anexo N° 3** de la *Norma Técnica que regula el Año Escolar 2027* (MINEDU Perú) para cada alumno de tu aula.

## ¿Qué incluye?

- **Formato oficial exacto en A4 (2 páginas por alumno)**: reproduce el encabezado `PERÚ | Ministerio de Educación | NORMA TÉCNICA | Código` y las 8 secciones (I–VIII) tal como las pide el estado.
- **Gestión de múltiples alumnos**: agrega alumnos uno por uno o **pega tu lista completa** desde Excel/SIAGIE.
- **Ordenamiento fácil**: ordena con flechas ↑/↓ o alfabéticamente (A–Z) antes de imprimir.
- **Impresión masiva en orden**: imprime o guarda en un solo PDF todas las fichas seleccionadas en orden exacto (ideal para impresión a **doble cara**: cada alumno queda en 1 hoja adelante y atrás).
- **Frases rápidas**: sugerencias editables para agilizar el llenado de fortalezas, debilidades, conducta, barreras, apoyos y recomendaciones.
- **Guardado automático y respaldos**: todo se guarda en tu navegador (`localStorage`), con botones para **Descargar respaldo (.json)** y **Abrir respaldo**.
- **Logo oficial personalizable**: incluye un encabezado vectorizado y también permite subir una imagen PNG del logo MINEDU si lo deseas.

## Cómo usarla en tu PC

```bash
npm install
npm run dev
```

Abre el enlace que aparece en pantalla (normalmente `http://localhost:5173`).

## Cómo subirla a Vercel (gratis)

### Opción 1: Desde GitHub (recomendado)
1. Crea un repositorio en GitHub y sube todos los archivos de esta carpeta.
2. Entra a [vercel.com](https://vercel.com), inicia sesión y haz clic en **Add New → Project**.
3. Selecciona tu repositorio (Vercel detecta Vite automáticamente con `vercel.json`).
4. Haz clic en **Deploy**. En menos de 1 minuto tendrás tu enlace listo para usar desde cualquier computadora.

### Opción 2: Con Vercel CLI
```bash
npx vercel --prod
```

## Consejos para generar el PDF perfecto

1. Pulsa **Imprimir todos** (o **Este alumno**).
2. En la ventana de impresión del navegador (Chrome o Edge):
   - **Destino**: *Guardar como PDF* (o elige tu impresora).
   - **Tamaño de papel**: *A4*.
   - **Márgenes**: *Ninguno*.
   - **Opciones**: activa *Gráficos de fondo* (y desactiva *Encabezados y pies de página*).
   - **Impresión a doble cara** (opcional): *Voltear por el borde largo* — cada alumno saldrá en exactamente **1 hoja física**.
