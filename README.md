# Gestiora Web

Sitio estático de Gestiora, desarrollado por Jecsdev. HTML, CSS y JavaScript vanilla. El directorio es independiente de los proyectos móviles y se despliega tal cual.

## Vista local

Desde esta carpeta, ejecuta cualquiera de estos comandos y abre [localhost:8000](http://localhost:8000/).

~~~powershell
py -m http.server 8000
# O con Python en el PATH
python -m http.server 8000
~~~

El sitio usa rutas relativas a la raíz. Sirve esta carpeta como raíz para cargar las páginas y sus recursos.

| Idioma | Landing | Política |
| --- | --- | --- |
| Español (predeterminado) | `/` | `/privacy/` |
| English | `/en/` | `/en/privacy/` |
| Français | `/fr/` | `/fr/privacy/` |

Las seis páginas tienen HTML completo. Edita los tres HTML de la landing para cambiar su texto, y los tres `privacy/index.html` equivalentes para actualizar la política. Despliega nuevamente la carpeta para publicar cambios. El selector cambia de página y conserva el tipo de contenido (landing o política).

## Configuración

- `assets/js/config.js` contiene las URLs de las tiendas. Conserva `null` hasta confirmar que el enlace HTTPS lleva a una ficha pública de la tienda correspondiente. Hero y footer aplican la misma configuración.
- Las consultas de soporte y privacidad se atienden por correo mediante Cloudflare Email Routing. Si cambia la dirección, actualiza los enlaces mailto de los HTML y `assets/contact.txt`, que usa la app para su botón de correo.
- La captura de portada muestra una pantalla real de la app en inglés. La página reutiliza el icono y las tipografías de la app. Las licencias SIL OFL se incluyen en `assets/fonts/`.

## Cloudflare Pages

1. Crea un proyecto Pages y carga esta carpeta por Direct Upload, o conecta un repositorio que la contenga. El nivel superior del directorio que subas debe contener `index.html` y `_headers`.
2. Con integración Git, selecciona el preset `None`. Usa el directorio de este sitio como raíz o directorio de salida, según cómo esté organizado el repo. Puedes dejar el comando vacío si Pages lo permite o usar `exit 0`. Para un repo que contiene solo este sitio, la salida es `.`.
3. Agrega `gestiora.jecsdev.com` en **Custom domains** del proyecto Pages y verifica HTTPS. Comprueba las seis rutas, `/privacy` y `/sitemap.xml`. Las URLs públicas de SEO presuponen ese dominio.
4. Usa el enlace público HTTPS de `/privacy/` en Play Console después de verificar que abre sin sesión iniciada. Las traducciones están enlazadas en la propia política.

Consulta el [informe de verificación y pendientes](VERIFICACION.md) antes de publicar. Documentación de [HTML estático en Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) y [dominios personalizados](https://developers.cloudflare.com/pages/configuration/custom-domains/).
