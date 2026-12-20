# RaveRadio Web

Web responsive de RaveRadio construida con Next.js.

## Requisitos
- Node.js 18.17 o superior
- URL directa del streaming de audio

## Ejecutar localmente
```bash
npm install
cp .env.example .env.local
```
Edita `.env.local` y configura `NEXT_PUBLIC_STREAM_URL` con la URL directa del audio (MP3/AAC/stream compatible), no con la URL de la página de la radio.

```bash
npm run dev
```
Abre http://localhost:3000

## Publicar
1. Sube este proyecto a un repositorio GitHub.
2. En Vercel selecciona **Add New → Project** e importa el repositorio.
3. Añade la variable `NEXT_PUBLIC_STREAM_URL` en Project Settings → Environment Variables.
4. Pulsa Deploy.

La sesión de House-Mixes incluida en la web es un enlace externo a la grabación compartida. El reproductor en vivo necesita la URL directa del servidor de streaming.


## Streaming RaveRadio
La dirección inicial configurada es `http://uk21freenew.listen2myradio.com:29150/`. Si el proveedor entrega una ruta distinta o una URL HTTPS, reemplaza `NEXT_PUBLIC_STREAM_URL` en las variables de entorno de Vercel. Los navegadores pueden bloquear audio HTTP dentro de una web HTTPS (contenido mixto); si ocurre, solicita al proveedor la URL segura HTTPS del reproductor/stream.
