# Notas de back del rework

## 1. Entrar

No necesita back.

La pantalla pide correo y contraseña, nada más. Entrar abre `/inicio` sin cuenta ni API. No hay contrato nuevo.

## 2. Inicio

No necesita back.

Es la bienvenida del prototipo: reloj, logotipo, saludo y las cuatro opciones al centro. No lleva barra lateral. La barra queda para cuando se abre un módulo. Salir solo cierra la sesión que ya existe.

## 3. Clientes

No necesita back.

La lista y la ficha son un mock con datos de ejemplo. No hay API ni sesión real. La lista no muestra agentes ni el identificador; el giro sí. La columna es Tareas: cuántas tiene el cliente y, si cabe, el nombre. Desde la lista se abre `/clientes/:id`. Al entrar desde Inicio aparece el menú lateral.

Una tarea es el perfil de hoy. El hallazgo se marcará con esa tarea. El PDF del cliente se podrá filtrar por tarea. No hay un agente por tema. En el menú, ese apartado se llama Tareas y no vive dentro de la ficha del cliente. Un cliente puede tener varias. La lista está en `/tareas` y sigue el catálogo del prototipo: Nueva tarea (no guarda), la en curso se ve como la ronda en turno (etiquetado) e impuestos se ve listo. El PDF no nace en la tarea. Se arma en Reportes. La lista y la ficha de ejemplo ya están; todavía no hay PDF real. El formato lo aplica Reportes al armar el PDF. Detallado usa todo lo que el documento dé. Ejecutivo resume. Corto es más breve, no una línea. Fuente, fecha y enlace van siempre. La ficha no muestra estado. El estado sigue en la tabla. La ficha en curso (`/tareas/etiquetado`) muestra el recorrido de esa misma ronda (fuentes, qué encontró, error si hay) y sus hallazgos. Impuestos está en `/tareas/impuestos`. No hay agente por tema ni rastreo distinto. El envío automático pasa de cliente a tarea. En Nueva tarea y en las fichas, el interruptor Requiere autorización vive en reporte y envío. Encendido, el reporte espera en Reportes hasta que el analista de la sesión lo suelta. Apagado, se envía solo al armarse. Desde la tarea no se envía nada. El alta y la ficha del cliente ya no tienen esa opción. Nueva tarea y las fichas muestran: nombre de la tarea, título del PDF, objetivo, fuentes del cliente (elegibles), palabras y temas confirmados, y destinatarios del cliente. No hay vigencia ni una fecha que programe el rastreo. Instrucciones no se guarda y no entra al clasificador. El objetivo es el único texto libre. Tema no existe. El nombre es solo la etiqueta de la lista. La tarea nace con todas las fuentes del cliente; la elección sirve para excluir. Al clasificar, un hallazgo solo se etiqueta a la tarea si su fuente sigue marcada. El horario de búsqueda es del cliente. En Nueva tarea y en las fichas queda bloqueado hasta marcar un check: modificarlo cambia el inicio de todas las tareas de ese cliente. Sin el check no se editan días ni hora. El corte del reporte sigue editable y es solo de esa tarea; no crea otro cron y no enciende el agente. El periodo del reporte es desde hace un año hasta hoy, desde hace un mes hasta hoy, a partir de hoy, un rango de fechas, o toda la historia (sin filtro). Solo se incluyen los hallazgos publicados durante el periodo seleccionado que aún estén disponibles en la página. Si la información fue eliminada o reemplazada, no se podrá recuperar. El periodo llega hasta el día en que se arma el reporte. La primera corrida de una tarea incluye lo del periodo que aún no haya entrado a un reporte de esa tarea. La siguiente corrida de la misma tarea deja fuera lo ya incluido. Otra tarea, aunque tenga los mismos temas y el mismo periodo, empieza de cero y puede incluir esos hallazgos. Las tareas no se mezclan. El PDF se genera en Reportes.

La tabla de `/tareas` ya muestra, con datos de ejemplo: nombre de la tarea, cliente, cuántas fuentes tiene, el horario del reporte (días y hora de esa tarea), si está en curso o listo, y si está activa o pausada. Ver trazabilidad abre las rondas de esa tarea, no la auditoría del cliente. Los logs del agente se muestran en lenguaje de la persona: qué buscó, qué encontró y si falló una fuente.

Cuando se conecte, el back tendrá que activar y pausar una tarea. Eliminar es soft delete: no hay borrado físico. La tarea sale del catálogo y el historial se consulta en Eliminadas. Desde ahí no se reactiva ni se edita: solo se consulta. El buscador es por nombre de la tarea, título del PDF y cliente. El filtro de la tabla es por cliente.

## 4. Ficha del cliente

No necesita back.

La ficha de ejemplo muestra nombre, correo, teléfono, contactos y las fuentes ligadas (cuántas y cuáles). El identificador no se muestra ni se llena; el slug solo vive en los datos de ejemplo. En fiscales quedan razón social, RFC, código postal, uso de CFDI, régimen y domicilio. No hay agentes investigadores.

Domicilio será un campo nuevo del cliente cuando se conecte. Hoy solo vive en el ejemplo de la ficha; el alta actual no lo guarda.

El horario de rastreo (días y hora) se guarda en el cliente. El alta y la ficha lo editan. No hay palabras ni temas en el cliente.

El día y la hora de rastreo del cliente encienden el rastreo de ese cliente. Hoy es una sola corrida a las 7:00. Coca-Cola lunes 7 corre a las 7 y GNC lunes 10 corre a las 10. La hora del reporte no enciende el agente.

La trazabilidad del cliente es el alta y los cambios: cuándo se creó, cuándo se modificó, quién y qué cambió. Se abre desde la fila de la lista. El recorrido de fuentes queda en la pantalla del agente. Todavía no hay un contrato para ese trazo.

## 5. Reportes

No necesita back.

El menú abre `/reportes`. La hoja de ejemplo sigue el maquetado: Cómo funciona, cuatro conteos (por autorizar, programados, enviados, envío fallido), buscador y filtro de cliente. La tabla muestra el reporte y debajo el nombre de la tarea, cliente, riesgo, periodo, hallazgos, nuevos, generado, responsable, quién autorizó y envió, estatus y opciones. Las opciones son abrir, previsualizar, descargar, trazabilidad y, si el envío falló, reintentar. No hay chat, ni descarga masiva, ni PDF real. Previsualizar muestra los hallazgos. Descargar avisa que no hay archivo.

Etiquetado frontal está por autorizar. Impuestos a bebidas ya se envió. Comercio electrónico está programado. Suplementos falló el envío. Autorizar solo cambia el que espera a enviado. Reintentar solo cambia el que falló. Si ya se envió, no se vuelve a mandar. Cuando se conecte, el back guarda ese estado en el reporte de esa tarea. Las tareas no se mezclan.

La ficha (`/reportes/:id`) muestra los pasos del estado, cómo se generó, previsualizar, descargar y autorizar envío. Previsualizar abre en un modal, encima de la ficha, una carta de ejemplo: hoja, membrete, destinatario y hallazgos incluidos. Cerrar el modal regresa a la ficha. No es un archivo. Descargar sigue avisando que no hay archivo. Cuando se conecte, Descargar PDF solo genera el archivo. En la propuesta, pre-reporte pasa a llamarse reporte. Autorizar y enviar manda ese PDF. Al pulsarlo, un aviso dice que se enviará y no se puede revertir. Si cancelan, no cambia. Si confirman, el ejemplo pasa a enviado. Si aún no existe, ese botón lo genera y lo envía. La autorización no frena la descarga. Los hallazgos se filtran por categoría, solo nuevos y fuente. Incluir o sacar solo vale mientras espera autorización. En cada hallazgo, “Qué significa para el cliente” es un párrafo de ejemplo. Al clasificar, OpenAI escribe ese párrafo con el hallazgo y el giro del cliente. El chat es un recuadro de ejemplo: deja la pregunta y no responde de verdad. La trazabilidad del reporte es solo de ese reporte: quién generó el PDF, quién sacó o volvió a incluir un hallazgo, quién autorizó y si el correo salió. Se abre con Ver trazabilidad en la tabla y en la ficha. No mezcla los logs del cliente ni los de la tarea.

## 6. Fuentes

No necesita back.

El menú abre `/fuentes`. El catálogo de ejemplo sigue la tabla del maquetado: fuente, tipo, alcance, cuántas tareas la usan, vigencia o última lectura, y estado. Web, PDF y Word se leen. YouTube, redes, video y audio se muestran y dicen que todavía no se leen. Nueva fuente es de ejemplo y no guarda. El alta ofrece página web o Documento, y el documento acepta PDF o Word. En los dos se elige si es Oficial o Noticiero. No hay multimedia, redes, video ni audio. Cuando se conecte, Oficial o Noticiero se guarda con la fuente y el back solo enciende la lectura de web, PDF y Word.

## 7. Configuración

No necesita back.

El menú abre `/configuracion`. La pantalla de ejemplo tiene perfil, firma y avisos. No guarda. No hay roles. La firma del analista se pone en el PDF cuando autoriza el envío. Antes, la previsualización no lleva firma. Los avisos llegan por correo: hallazgo crítico, reporte por autorizar, reporte enviado y resumen diario. No son notificaciones del teléfono. Cuando se conecte, el back guarda el perfil, la firma y esas preferencias de correo del analista de la sesión.
