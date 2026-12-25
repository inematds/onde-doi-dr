# Onde Dói DR

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

[![Onde Dói DR](guia/assets/banner-es.jpg)](https://inematds.github.io/onde-doi-dr/guia/es/)

## Qué es

Un panel gratuito para que médicos y fisioterapeutas hagan un seguimiento de los pacientes con dolor entre consultas.
Durante la consulta, el profesional elige los movimientos y la dosis, firma el plan y lo entrega mediante un enlace
o un código QR. El paciente ve cada movimiento en una animación, marca los que hizo y anota su dolor del 0 al 10
todos los días. Cuando envía el informe por WhatsApp, el panel del profesional muestra las cifras y activa las alertas.
Funciona en el navegador, sin registro ni servidor, y no realiza diagnósticos.

- **Panel del profesional:** https://inematds.github.io/onde-doi-dr/app/profissional/
- **Pantalla del paciente** (se abre con el enlace del plan): https://inematds.github.io/onde-doi-dr/app/paciente/
- **Guía:** https://inematds.github.io/onde-doi-dr/guia/es/
- **Crear desde cero:** [PLAYBOOK.es.md](PLAYBOOK.es.md) · **Qué viene después:** [ROADMAP.es.md](ROADMAP.es.md)
- **De dónde sale cada movimiento y cada alerta:** [FONTES.md](FONTES.md) (en portugués)
- **Proyecto hermano, para que el paciente lo use por su cuenta:** [Onde Dói](https://github.com/inematds/onde-doi)

## Pídeselo a tu IA

```
Lee el repositorio https://github.com/inematds/onde-doi-dr (el README, el FONTES.md, el ROADMAP.md y la carpeta app).
Explícame en términos sencillos cómo usaría esto un médico o fisioterapeuta con sus pacientes, qué hace el sistema
y qué no hace. No instales ni cambies nada hasta que te diga que sí.
```

## Cómo funciona para cada persona

| | Profesional | Paciente |
|---|---|---|
| Durante la consulta | Elige los movimientos (16, de 8 regiones), ajusta la dosis, indica cuándo quiere recibir avisos y firma el plan | Escanea el código QR o recibe el enlace y acepta el seguimiento |
| Todos los días | — | Ve las animaciones, marca los movimientos que hizo, anota el dolor del 0 al 10 e indica si apareció algún signo de alarma |
| Dolor en el límite o signo de alarma | — | La aplicación indica que suspenda los movimientos ese día, explica cuándo es una urgencia (192) y le pide que envíe el informe |
| Cuando lo acuerden | Abre el enlace del informe en el teléfono o en la computadora y se actualiza el panel de ese dispositivo | Pulsa «Enviar informe por WhatsApp» |
| En el panel | Cifras de la parte superior (con alerta, sin informe a tiempo, en seguimiento, movimientos realizados y dolor promedio), lista «Te necesita» y evolución de cada paciente | — |

**Qué no hace el sistema:** no envía avisos automáticos (el profesional solo ve lo que el paciente envía), no realiza
diagnósticos, no guarda nada en un servidor y no cobra nada. Antes de dar indicaciones a distancia, consulta las
normas de tu consejo profesional.

## Cuánto cuesta

Nada: la guía, el panel y la app del paciente son gratis, sin registro y sin cobro por uso. Tú y el paciente solo necesitan un navegador, internet y, de preferencia, WhatsApp. La IA es opcional, sirve para explicar o modificar el proyecto, y usa el plan que ya tienes.

- **🧠 IA:** Opcional. Explica el proyecto o te ayuda a armar tu versión, con las solicitudes listas del kit. Consume el límite de tu plan. El panel y la app no usan IA.
- **⚙️ Programa, sin IA:** El plan, el código QR, el diario, las alertas y las cifras del panel funcionan en el navegador, sin gastar IA. Los datos se quedan en cada dispositivo.
- **🔌 Servicio externo:** No hay API de pago ni clave. La app solo abre WhatsApp con el mensaje listo, y la persona toca enviar. Las tipografías de las pantallas vienen de Google Fonts.

## Qué incluye el kit

Este kit te ayuda a preparar el plan de movimientos del paciente en la consulta y a seguir el dolor, los movimientos hechos y las alertas con los informes que te envía. Para eso, recibes lo siguiente:

**Las piezas principales**

- **[Panel del profesional](app/profissional/index.html)**: muestra las cifras de la parte superior, la lista "Precisa de você" y la evolución del dolor de cada paciente.
- **[Plan con enlace y código QR](app/profissional/index.html)**: reúne movimientos, dosis y límites de alerta en un plan con tu nombre, listo para compartir con un enlace o un código QR.
- **[Diario del paciente](app/paciente/index.html)**: muestra una animación de cada movimiento, guarda el dolor de 0 a 10 y prepara el informe que el paciente envía por WhatsApp.
- **[Catálogo de movimientos](app/comum/catalogo.js)**: reúne 16 movimientos de 8 zonas del cuerpo, con pasos, dosis sugerida, qué evitar y la fuente de cada uno.
- **[Reglas de las alertas](app/comum/elo.js)**: calcula cinco alertas: señal de alerta, dolor alto, dolor en aumento, falta de informe y pocos movimientos hechos.

**Qué más incluye**

- **[Pacientes de ejemplo](app/profissional/index.html)**: llena el panel con cuatro pacientes ficticios, para que veas las alertas antes de usarlo con alguien.
- **[Copia de seguridad](app/profissional/index.html)**: descarga los datos del panel en un archivo, que puedes volver a abrir en otra computadora.
- **[Lista de fuentes y precauciones (en portugués)](FONTES.md)**: indica de qué folleto de salud salió cada movimiento y qué revisar antes de indicarlo.
- **[Playbook](PLAYBOOK.es.md)**: enseña a construir una versión pequeña desde cero, en 8 pasos, con una instrucción lista para que la IA complete el resto.
- **[Comandos para la terminal](kit/dr.js)**: lista los movimientos, genera el enlace de un plan y muestra qué contiene un enlace; requiere Node, un programa gratuito.
- **[Pruebas automáticas](tests)**: verifica las reglas y el recorrido del plan al informe; es para quien va a modificar el código y requiere Node.
- **[Mapa de lo que viene después](ROADMAP.es.md)**: separa lo que ya está listo de lo que todavía falta hacer, como el ajuste automático de la dosis y el aviso al instante.

---

## Instalación técnica

Necesitas Node 18 o una versión posterior para ejecutar los comandos y las pruebas. Para abrir las páginas basta con el navegador.

```bash
git clone https://github.com/inematds/onde-doi-dr && cd onde-doi-dr
python3 -m http.server 8000               # painel em http://localhost:8000/app/profissional/
node --test tests/teste.js                # 18 testes do núcleo
npm i -D playwright && npx playwright install chromium   # uma vez, para o teste no navegador
node tests/navegador.mjs                  # ponta a ponta no navegador
node kit/dr.js movimentos                 # lista os movimentos
node kit/dr.js plano --pac "Ana" --mov ponte,gato --pro "Dra. X"   # gera o link do plano
node kit/dr.js ler "<link do plano ou do relatório>"              # mostra o que tem no link
```

| Archivo | Para qué sirve |
|---|---|
| `app/profissional/index.html` | Panel con perfil, creación de planes con enlace y QR, cifras, alertas, ficha del paciente y copia de seguridad |
| `app/paciente/index.html` | Aceptación del seguimiento, escala del dolor, signos de alarma, movimientos animados, informe por WhatsApp y recordatorio de calendario |
| `app/comum/elo.js` | Lógica central del plan, el diario, el informe, las alertas y las cifras del panel |
| `app/comum/catalogo.js`, `motor.js` | Movimientos e ilustraciones copiados sin cambios de [onde-doi](https://github.com/inematds/onde-doi) (commit en `ORIGEM-onde-doi.txt`) |
| `app/comum/qrcode.js` | Generador de códigos QR (qrcode-generator, MIT) |
| `kit/dr.js` | Línea de comandos |
| `tests/teste.js`, `tests/navegador.mjs` | Pruebas |

**Cómo circulan los datos.** El plan va dentro del enlace, después del `#`. Esa parte de la dirección se queda en el
dispositivo cuando se carga la página. El diario se guarda en el `localStorage` del teléfono del paciente. El informe
también vuelve al profesional en un enlace, con `#r=`. El panel lo lee y lo guarda en el `localStorage` de su navegador.
El informe incluye el plan. Si el profesional lo abre en un dispositivo donde aún no figuraba ese paciente, el paciente
se añade al panel de ese dispositivo. Cada dispositivo guarda su propio panel. Para reunir los datos, usa la copia de
seguridad. Todo se guarda como JSON comprimido con deflate y codificado en base64url. El sistema limpia el contenido
que llega por enlace y lo muestra siempre como texto, sin interpretarlo como HTML.

**Alertas** (reglas en `avaliar()`, `app/comum/elo.js`):

| Alerta | Cuándo se activa | Color |
|---|---|---|
| Signo de alarma | El paciente marcó un signo de alarma (general o de alguna región del plan) | Rojo |
| Dolor intenso | Último valor de dolor ≥ límite del plan (7 por defecto) | Rojo |
| Aumento del dolor | Último valor de dolor − menor valor de los 3 primeros registros ≥ límite (3 por defecto) | Rojo |
| Sin informe | Días desde el último informe ≥ límite (3 por defecto) | Amarillo |
| Pocos movimientos | Menos del 50 % de los movimientos realizados en los últimos 7 días | Amarillo |

Al pulsar «Enterado», se desactivan las alertas rojas que ya se han visto. Si otro día se registra un problema, la alerta se vuelve a activar.

**Pruebas.** `tests/teste.js` comprueba el envío del plan y la devolución del informe por enlace, la validación de los
datos externos (tamaños, movimientos desconocidos, fechas no válidas y códigos demasiado grandes), los signos de alarma
por región, el registro diario, cada alerta, la opción «Enterado», el cumplimiento del plan, las cifras del panel, el
escape de HTML, el enlace de WhatsApp, el recordatorio de calendario, el gráfico y la línea de comandos.
`tests/navegador.mjs` recorre todo el proceso en dos navegadores (profesional y paciente) y verifica que el HTML de un
nombre se muestra como texto y que el sistema rechaza el informe de un plan desconocido.

## El proceso, de principio a fin

1. 🧠 Decidir el cambio (movimiento nuevo, regla de alerta o pantalla).
2. 🤖 Incorporar todo movimiento o región nuevos primero en [onde-doi](https://github.com/inematds/onde-doi), con su fuente. Después, copiar `catalogo.js` y `motor.js` a `app/comum/` y actualizar `ORIGEM-onde-doi.txt`.
3. 🤖 Si cambia una regla de alerta o una cifra del panel, modificar `app/comum/elo.js` y la prueba correspondiente en `tests/teste.js`.
4. ⚙️ Ejecutar `node --test tests/teste.js` y `node tests/navegador.mjs`.
5. 🧠 Abrir el panel con «Ver con pacientes de ejemplo» y revisar las pantallas.
6. 🤖 Actualizar la guía (`guia/`) y los archivos README si cambia algo que se muestra al usuario.
7. 🧠 Ejecutar `git commit` y `git push`. GitHub Pages publica automáticamente.

## Límites

Los movimientos proceden de folletos para pacientes (NHS, Versus Arthritis, AAOS). Algunos se diseñaron para personas
con artritis o en recuperación de una lesión. Ningún fisioterapeuta ha revisado el conjunto. El profesional que firma
el plan decide qué movimientos indica. Los datos se guardan en el navegador. Si se borran los datos del navegador, se
pierde el panel. La copia de seguridad permite recuperarlo. El profesional solo recibe la información que el paciente envía.