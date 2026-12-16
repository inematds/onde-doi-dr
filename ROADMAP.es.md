# Hoja de ruta de Onde Dói DR

## Versión 1 — lista (16/12/2026)

El profesional atiende al paciente, prepara el plan y hace el seguimiento. Las alertas del panel son la única función automática.

- El profesional firma el plan con su nombre y número de registro y lo entrega mediante un enlace o un código QR.
- El paciente acepta el seguimiento, ve los movimientos animados y registra a diario el dolor y las señales de alerta.
- Si el dolor alcanza el límite o aparece una señal de alerta, la aplicación le indica al paciente que interrumpa los ejercicios por ese día y envíe el informe.
- El paciente envía el informe por WhatsApp y el panel lo lee y se actualiza.
- El panel muestra cifras en la parte superior, la lista «Requiere tu atención», la evolución del dolor y el registro diario de cada paciente.
- Sin servidor, sin registro de usuario y gratis.

## Versión 2 — después de la consulta, el sistema ayuda de forma automática (pendiente)

Pedido de Nei (16/12/2026): "versao2 pode ser automatico depois do paciente ter feito uma consulta ele tem o
sitema automatizado para ajudar. e claro o medico vai ter monitoramentos e alertas".
(«La versión 2 puede ser automática. Después de la consulta, el paciente cuenta con un sistema automatizado que lo ayuda. Y, por supuesto, el médico tendrá seguimiento y alertas»).

Se mantiene el mismo límite. **El sistema nunca prescribe sin aprobación**. Aplica ajustes según las reglas que
firmó el profesional y le avisa.

| Paso | Qué hace | Qué requiere |
|---|---|---|
| 2.0 Movimiento del profesional | Campo para que el profesional describa un movimiento propio (solo texto, sin ilustración), además de los 16 del catálogo. | Basta con indicar claramente que el propio profesional es la fuente |
| 2.1 Progresión según reglas | El profesional define una regla en el plan. «Si el dolor se mantiene en ≤ 3 durante N días y se completa ≥ 80 % de lo previsto, sube un nivel. Si el dolor supera 5, baja un nivel». La aplicación del paciente aplica el cambio y lo registra en el informe. | Niveles de dosificación por movimiento en el catálogo, con su fuente |
| 2.2 Recordatorio en el móvil | Notificación diaria sin necesidad de descargar un archivo de calendario. | Aplicación instalable (PWA) con service worker |
| 2.3 Informe automático | El registro diario se envía automáticamente al profesional, sin que el paciente tenga que pulsar «Enviar». | Servidor y cumplimiento de la LGPD en materia de consentimiento, alojamiento y acceso |
| 2.4 Alerta en tiempo real | Si aparece una señal de alerta, el sistema avisa de inmediato al profesional por WhatsApp, correo electrónico o notificación. | Servidor y paso 2.3 |
| 2.5 Panel en varios dispositivos | El mismo panel está disponible en el ordenador y el móvil del profesional y para el equipo de la clínica. | Servidor e inicio de sesión |
| 2.6 Sugerencia de plan | A partir del motivo de consulta registrado, el sistema sugiere movimientos que el profesional puede aprobar o editar. | Revisión clínica de los movimientos |

Antes del paso 2.3, confirmar las normas de los consejos profesionales (CFM y COFFITO) sobre el seguimiento a distancia y si el ajuste automático hace que la Anvisa clasifique el sistema como software de salud. Antes de darlo a conocer a las clínicas, un fisioterapeuta debe revisar los 16 movimientos.