# Política de Privacidad

**Última Actualización:** 15 de diciembre de 2026

## Introducción

Bienvenido a UpSpeech ("nosotros" o "nuestro/a"). UpSpeech es operada por UPSPEECH, SOCIEDADE UNIPESSOAL, LDA., con sede en Portugal. Estamos comprometidos con la protección de su privacidad y el tratamiento de su información personal con cuidado y transparencia. Esta Política de Privacidad explica cómo recopilamos, utilizamos, divulgamos y protegemos su información cuando utiliza nuestra plataforma de logopedia.

UpSpeech es una plataforma multi-tenant de software como servicio (SaaS) diseñada para logopedas y sus pacientes en todo el espectro de la logopedia, siendo la tartamudez la primera condición cubierta. Da soporte a la práctica estructurada entre sesiones, a la retroalimentación del logopeda y a la automatización de informes clínicos asistida por IA. UpSpeech está disponible como aplicación web y como aplicaciones móviles para iOS y Android.

Al utilizar UpSpeech, acepta la recopilación y el uso de información de acuerdo con esta política. Si no está de acuerdo con nuestras políticas y prácticas, por favor no utilice nuestra plataforma.

## Información que Recopilamos

### 1. Información de la Cuenta

Cuando crea una cuenta, recopilamos:

- **Dirección de correo electrónico** - Utilizada para autenticación y comunicaciones de la cuenta
- **Contraseña** - Protegida con bcrypt (nunca almacenamos contraseñas en texto plano)
- **Nombre completo** (nombre y apellidos) - Utilizado para identificación y generación de informes
- **Rol del usuario** - Determina su nivel de acceso (propietario, administrador, logopeda, cliente/paciente, miembro)
- **Preferencia de idioma** - Para la presentación localizada de la interfaz (inglés, portugués, español)
- **Afiliación organizativa** - La organización/tenant a la que pertenece

### 2. Grabaciones de Audio y Vídeo

UpSpeech permite a los usuarios cargar grabaciones de habla para su análisis:

- **Ficheros de audio/vídeo** - Grabaciones de sesiones de habla, que pueden contener datos de voz y otra información identificable
- **Metadatos de la grabación** - Nombre original del fichero, tipo de fichero, tamaño, duración, fecha y hora de carga
- **Tipo de grabación** - Si la grabación es solo audio o vídeo y audio
- **Tipo de informe** - Clasificación como evaluación o grabación de sesión
- **Confirmación de consentimiento** - Confirmación de que ha obtenido el consentimiento necesario antes de cargar grabaciones
- **Hash del fichero** - Un hash criptográfico utilizado para detectar cargas duplicadas dentro de su organización

**Importante:** Las grabaciones de audio y vídeo pueden contener información sanitaria sensible. Almacenamos estos ficheros en un servicio de almacenamiento en la nube en la Unión Europea, con cifrado en reposo y en tránsito.

### 3. Transcripciones y Contenido Generado por IA

Utilizamos servicios de inteligencia artificial de terceros para procesar sus grabaciones de audio:

- **Transcripciones** - Transcripciones de texto generadas a partir de sus grabaciones de audio mediante reconocimiento de habla por IA
- **Informes generados por IA** - Borradores de informes clínicos generados mediante modelos de lenguaje de gran escala
- **Anotaciones de disfluencias** - Detección y clasificación automatizadas de disfluencias del habla (repeticiones, prolongaciones, bloqueos)
- **Datos de análisis del habla** - Análisis estadístico de patrones del habla y gravedad de la tartamudez
- **Conversaciones de práctica en tiempo real** - En escenarios de práctica interactivos ("modo realista"), el audio en directo de su micrófono se transmite en tiempo real a servicios de voz por IA para que pueda mantener una conversación hablada con un compañero de práctica de IA. El audio en directo se procesa de forma transitoria para generar las respuestas habladas de la IA; una transcripción y un resumen de la conversación pueden conservarse como parte de su historial de práctica

### 4. Informes Clínicos y Notas

Los logopedas crean y gestionan documentación clínica:

- **Contenido de los informes** - Observaciones clínicas, evaluaciones, recomendaciones de tratamiento (formateados en HTML, saneados por seguridad)
- **Metadatos de los informes** - Título, estado (borrador/listo), tipo de informe (evaluación, sesión, informe para seguro), fecha de creación
- **Notas de los informes** - Notas y observaciones clínicas adicionales
- **Selecciones de ejercicios** - Ejercicios de consulta asociados a los informes

### 5. Relaciones Logopeda-Paciente

Registramos relaciones profesionales dentro de la plataforma:

- **Asignaciones de logopedas** - Vínculos formales entre logopedas y sus pacientes
- **Estado de la asignación** - Si la relación está activa o inactiva
- **Códigos de invitación** - Códigos utilizados por los logopedas para invitar a pacientes a la plataforma
- **Asignaciones de ejercicios** - Minijuegos y ejercicios de consulta asignados por los logopedas a los pacientes
- **Estado de finalización** - Estado de finalización, clasificaciones de dificultad, grabaciones de los pacientes

### 6. Datos de Progreso y Análisis

Registramos el progreso de los usuarios y el uso de la plataforma:

- **Datos de finalización de ejercicios** - Qué ejercicios se completaron, cuándo, y grabaciones asociadas
- **Estadísticas de disfluencias** - Mediciones cuantitativas de comportamientos de tartamudez a lo largo del tiempo
- **Anotaciones de técnicas** - Uso de técnicas terapéuticas (tartamudeo voluntario, pull-outs, cancelaciones, etc.)
- **Métricas de progreso** - Resúmenes estadísticos de la evolución del paciente
- **Uso de la plataforma** - Horarios de inicio de sesión, uso de funcionalidades, duración de las sesiones

### 7. Comentarios y Comunicaciones

Los usuarios pueden proporcionar comentarios dentro de la plataforma:

- **Comentarios sobre informes** - Comentarios y valoraciones sobre informes generados
- **Comentarios generales** - Informes de errores, solicitudes de funcionalidades, comentarios sobre la experiencia de uso
- **Comunicaciones de soporte** - Correspondencia por correo electrónico con nuestro equipo de soporte
- **Notificaciones del sistema** - Actividad relacionada con su cuenta y pacientes asignados

### 8. Datos Técnicos y de Uso

Recopilamos automáticamente determinada información técnica:

- **Tokens de autenticación** - Tokens JWT almacenados en el localStorage de su navegador (web) o en el almacenamiento seguro del dispositivo (Keychain en iOS, Keystore en Android) en nuestras aplicaciones móviles, para mantener su sesión iniciada
- **Información del navegador** - Tipo de navegador, versión y tipo de dispositivo (para compatibilidad y resolución de problemas)
- **Información del dispositivo móvil** - Cuando utiliza nuestras aplicaciones iOS o Android, recopilamos la versión de la aplicación, el modelo del dispositivo y la versión del sistema operativo, para compatibilidad y resolución de problemas
- **Tokens de notificaciones push** - Si activa las notificaciones en la aplicación móvil, almacenamos un token push del dispositivo para poder entregarle recordatorios y actualizaciones
- **Dirección IP** - Para monitorización de seguridad y análisis geográfico
- **Registros de acceso** - Marcas de tiempo y acciones realizadas dentro de la plataforma (para auditoría de seguridad)

### 9. Datos de la Organización/Tenant

Para cuentas organizativas (clínicas de logopedia, centros sanitarios):

- **Nombre e identificador de la organización**
- **Marca personalizada** - Logotipo, esquema de colores, URL del sitio web, información de contacto
- **Preferencias de idioma y zona horaria**
- **Configuraciones de feature flags** - Qué funcionalidades de la plataforma están activadas para su organización

## Cómo Utilizamos Su Información

Utilizamos la información que recopilamos para los siguientes fines:

### 1. Proporcionar y Mejorar los Servicios

- **Gestión de cuentas** - Crear y gestionar cuentas de usuarios, autenticar usuarios
- **Análisis del habla** - Procesar grabaciones de audio para generar transcripciones e informes clínicos
- **Flujos de trabajo clínicos** - Permitir a los logopedas crear informes, asignar ejercicios y realizar el seguimiento del progreso de los pacientes
- **Participación del paciente** - Permitir a los pacientes completar ejercicios, cargar grabaciones y ver su progreso
- **Funcionalidad de la plataforma** - Ofrecer funcionalidades esenciales incluyendo aislamiento multi-tenant, control de acceso basado en roles y actualizaciones en tiempo real

### 2. Procesamiento por IA y Generación de Informes

- **Transcripción** - Enviar sus grabaciones de audio a un proveedor de reconocimiento de habla para conversión de habla a texto
- **Conversaciones de práctica en tiempo real** - Transmitir su audio en directo a servicios de voz y de lenguaje por IA para posibilitar escenarios de práctica hablada interactivos
- **Automatización de informes** - Generar borradores de informes clínicos mediante modelos de lenguaje de gran escala, basándose en la transcripción y su contexto clínico
- **Detección de disfluencias** - Identificar y clasificar automáticamente comportamientos de tartamudez en las grabaciones
- **Información clínica** - Proporcionar análisis estadísticos y tendencias para apoyar la planificación del tratamiento
- **Entrenamiento opcional del modelo (con consentimiento)** - Con su consentimiento explícito (opt-in), sus grabaciones de voz pueden conservarse después de que elimine su cuenta y utilizarse para entrenar futuras versiones de los modelos de IA de logopedia de UpSpeech. Se eliminan su nombre y los datos de su cuenta, pero una voz puede seguir identificando a quien habla, así que estas grabaciones siguen siendo datos personales y solo las usamos con su consentimiento. Es opcional, requiere adhesión explícita, y puede cambiar de opinión en el momento de la eliminación seleccionando "Eliminar todo". Las grabaciones de voz son datos biométricos en virtud del artículo 9 del RGPD; este tratamiento solo se realiza con su consentimiento específico y explícito

### 3. Comunicación

- **Notificaciones del servicio** - Enviar actualizaciones importantes sobre su cuenta, asignaciones o cambios en la plataforma
- **Invitaciones de logopedas** - Enviar códigos de invitación por correo electrónico a potenciales pacientes en nombre de los logopedas
- **Notificaciones push** - Si utiliza nuestra aplicación móvil y da su consentimiento, enviar recordatorios y actualizaciones sobre su práctica, asignaciones y cuenta a su dispositivo
- **Respuestas de soporte** - Responder a sus preguntas, comentarios y solicitudes de soporte
- **Comunicaciones administrativas** - Enviar información relacionada con la cuenta, alertas de seguridad o actualizaciones de políticas
- **Solicitudes del formulario de registro** - Cuando pulsa el botón del primer paso del formulario de registro de nuestro sitio web, guardamos el correo electrónico que introdujo y podemos ponernos en contacto con usted sobre su solicitud

### 4. Seguridad y Cumplimiento

- **Autenticación y autorización** - Verificar la identidad del usuario y aplicar permisos basados en roles
- **Prevención de fraude** - Detectar y prevenir accesos no autorizados, abusos o amenazas de seguridad
- **Aislamiento multi-tenant** - Garantizar la separación estricta de datos entre organizaciones
- **Registro de auditoría** - Mantener registros de accesos y modificaciones para cumplimiento de seguridad
- **Integridad de los datos** - Prevenir cargas duplicadas y garantizar la coherencia de los datos

### 5. Análisis y Mejora

- **Recuentos de uso** - Contamos cuántas personas usan cada función, con qué frecuencia y si vuelven a usarla, a partir de los registros que la plataforma ya guarda para prestar el servicio. Una vez al día, nuestros servidores envían los totales de ese día, de todas las personas, a PostHog, nuestro proveedor de análisis, que los guarda en la UE: cuántas prácticas se hicieron, cuántos pacientes practicaron, cuántas grabaciones se subieron y cuántas no se pudieron procesar, cuántos recordatorios se enviaron y se abrieron, y cuántas notificaciones no llegaron, cada uno también separado por plataforma cuando la conocemos. Estos totales son solo recuentos, sin nombre, cuenta ni clínica. La base es nuestro interés legítimo en mantener y mejorar el servicio.
- **Análisis de producto, solo si está de acuerdo** - Los datos de uso son opcionales. Se lo preguntamos en el aviso de cookies en la web y en la aplicación móvil, y el Sí nunca viene preseleccionado. Su respuesta se guarda en su cuenta, así que vale en todos los dispositivos en los que inicia sesión. Si dice que sí, la aplicación y la web envían eventos a PostHog, que los guarda en la UE: cuando una práctica empieza y termina, cuando una práctica se detiene antes de terminar y por qué (salió de la práctica, o falló la grabación o la subida), cuando abre un recordatorio y cuando le cuenta a su logopeda cómo fue una práctica. La web también envía qué páginas abre y cuándo sale de ellas, y los pasos principales del uso de la plataforma: registro e inicio de sesión, invitaciones enviadas y aceptadas, preguntas de anamnesis respondidas, planes asignados, comentarios enviados, informes generados y grabaciones realizadas, con su duración. La aplicación móvil también envía qué pantallas abre. Nuestros servidores envían tres eventos más: cuando se guarda una práctica, cuando una grabación no se puede procesar y cuando se le envía un recordatorio. Cada evento está vinculado al ID de su cuenta, a su rol y a su clínica. Los eventos de la aplicación o de la web llevan también el tipo de dispositivo y un ID aleatorio del dispositivo, y los de la aplicación móvil llevan la versión de la aplicación, la marca, el modelo y la versión del sistema operativo del teléfono, y el grupo de prueba o de estudio en el que está, si está en alguno. Nunca enviamos grabaciones, cómo valoró su habla, notas, respuestas que escribe, ni su nombre ni el de su logopeda. Decir que no no cambia nada en la aplicación, y puede cambiar su respuesta en cualquier momento en la Configuración de la aplicación móvil, en Datos de uso, o por correo electrónico a **support@upspeech.app**.
- **Desarrollo de funcionalidades** - Identificar qué funcionalidades son más valiosas y dónde concentrar los esfuerzos de desarrollo
- **Optimización del rendimiento** - Monitorizar el rendimiento del sistema e identificar cuellos de botella
- **Garantía de calidad** - Probar y mejorar la precisión de la transcripción por IA y la generación de informes

## Cómo Utilizamos la IA

La IA realiza cinco tareas en UpSpeech:

- **Transcripción** - Un proveedor de reconocimiento de habla convierte en texto las grabaciones que sube y el audio de los escenarios de práctica.
- **Borradores de informes** - Un modelo de lenguaje redacta un primer borrador del informe clínico a partir de la transcripción y del contexto que añade su terapeuta.
- **Conversaciones de práctica** - En los escenarios en modo realista, un proveedor de voz convierte su voz en texto y la respuesta del compañero de IA en voz, y un modelo de lenguaje redacta la respuesta.
- **Asistentes de chat** - Un modelo de lenguaje responde preguntas en los chats de la aplicación para pacientes y terapeutas, y en el asistente de ayuda.
- **Entrevista inicial** - Un modelo de lenguaje hace las preguntas de la entrevista inicial y resume las respuestas para su terapeuta.

**Las decisiones clínicas son de su terapeuta.** Un informe redactado por IA es un primer borrador para su terapeuta, que puede editarlo. Los recuentos de disfluencias y otros análisis automáticos apoyan el criterio de su terapeuta y no lo sustituyen. Ninguna decisión sobre su terapia la toma solo la IA.

**Qué enviamos.** Según la tarea: su grabación o el audio en directo, su transcripción, el contexto que su terapeuta escribe para un informe y sus mensajes de chat. En los escenarios de práctica y en la entrevista inicial también enviamos su nombre, para que la IA pueda dirigirse a usted.

**Quién lo recibe.** Los proveedores de IA que figuran en nuestra [página de Subencargados](/es/subprocessors/). Un servicio de trazabilidad de IA guarda un registro de cada solicitud y respuesta para que podamos comprobar la calidad de lo que produce la IA. Eliminamos ese registro a los 14 días, y cuando elimina su cuenta. Si elige en los ajustes de la cuenta dejar que guardemos sus conversaciones con la IA para mejorar los asistentes, guardamos las suyas más allá de los 14 días hasta que retire esa elección o elimine la cuenta. Si trasladamos alguno de estos tratamientos a otra empresa, actualizaremos esa página y le avisaremos antes de que el cambio surta efecto.

## Cómo Compartimos Su Información

No vendemos su información personal a terceros. Compartimos su información únicamente en las siguientes circunstancias limitadas:

### 1. Proveedores de Servicios Externos

Recurrimos a otras empresas para operar partes de UpSpeech. Cada una trata los datos únicamente siguiendo nuestras instrucciones y en virtud de un contrato con nosotros. Se dividen en estos grupos:

- **Alojamiento y almacenamiento** - Nuestros servidores, base de datos y almacenamiento de ficheros, todos en la Unión Europea
- **Proveedores de IA** - Reconocimiento de habla, generación de voz y modelos de lenguaje, que reciben grabaciones, transcripciones y mensajes de chat como se describe en "Cómo Utilizamos la IA"
- **Trazabilidad de IA** - Un registro de cada solicitud y respuesta de IA, utilizado para comprobar la calidad y corregir errores
- **Retransmisión de medios en tiempo real** - Transporta el audio en directo de las conversaciones de práctica cuando no es posible una conexión directa
- **Correo electrónico y notificaciones push** - Entrega correos transaccionales y notificaciones en su dispositivo móvil
- **Análisis de producto y seguimiento de errores** - Cómo se utiliza la plataforma, e informes de errores
- **Alojamiento del sitio web** - Nuestro sitio web público y su formulario de acceso anticipado

La lista completa, con lo que recibe cada proveedor, dónde trata los datos y la salvaguarda de cualquier transferencia fuera de la UE, está en nuestra [página de Subencargados](/es/subprocessors/). Actualizamos esa página antes de añadir o sustituir un proveedor.

### 2. Dentro de Su Organización

En nuestro sistema multi-tenant:

- **Los logopedas** de su organización pueden ver todos los informes y datos de pacientes dentro de la organización (sujetos a los permisos de su rol)
- **Los administradores** de su organización pueden gestionar usuarios, ver análisis y acceder a datos de toda la organización
- **Los pacientes** solo pueden ver sus propios datos de práctica y su progreso. Los informes de sesión son visibles para los terapeutas, no para los pacientes
- **Los propietarios de la plataforma** (administradores de UpSpeech) tienen acceso entre tenants únicamente para fines de administración del sistema y soporte

### 3. Requisitos Legales

Podemos divulgar su información si así lo exige la ley o en respuesta a:

- **Órdenes judiciales o procesos legales** - Citaciones, mandamientos u otras solicitudes legales
- **Solicitudes de las fuerzas del orden** - Solicitudes válidas de autoridades gubernamentales
- **Protección legal** - Para proteger nuestros derechos, propiedad o seguridad, o los de nuestros usuarios o del público
- **Cumplimiento normativo** - Para cumplir requisitos normativos aplicables de sanidad, protección de datos u otros

### 4. Transferencias Empresariales

Si UpSpeech participa en una fusión, adquisición o venta de activos, su información puede ser transferida a la entidad adquirente. Le notificaremos por correo electrónico y/o aviso destacado en nuestra plataforma de cualquier cambio en la propiedad o el control.

### 5. Con Su Consentimiento

Podemos compartir su información para otros fines con su consentimiento explícito, tales como:

- Compartir datos de investigación anonimizados con instituciones académicas
- Participar en estudios de caso o testimonios (con su aprobación previa)
- Integrar con herramientas de terceros que autorice

## Almacenamiento de Datos y Seguridad

### Dónde Almacenamos Sus Datos

- **Base de datos** - Base de datos PostgreSQL en nuestro proveedor de alojamiento, en servidores de la Unión Europea
- **Almacenamiento de ficheros** - Almacenamiento en la nube en la Unión Europea
- **Servidores de aplicaciones** - Nuestro proveedor de alojamiento, en servidores de la Unión Europea

### Medidas de Seguridad

Implementamos prácticas de seguridad estándar de la industria:

- **Cifrado en tránsito** - Todos los datos transmitidos entre su navegador y nuestros servidores utilizan cifrado TLS/SSL (HTTPS)
- **Cifrado en reposo** - Los ficheros de audio y las bases de datos están cifrados cuando se almacenan
- **Seguridad de contraseñas** - Las contraseñas se protegen con bcrypt, un algoritmo criptográfico seguro
- **Autenticación JWT** - Autenticación basada en tokens: el token de acceso dura 15 minutos y se renueva con un token de actualización de un solo uso que dura 7 días
- **Control de acceso basado en roles** - Aplicación estricta de permisos de usuario según los roles
- **Aislamiento multi-tenant** - El aislamiento a nivel de filas de la base de datos garantiza que las organizaciones no accedan a los datos de otras
- **Saneamiento de entradas** - Todas las entradas de los usuarios se sanean para prevenir XSS, inyección SQL y otros ataques
- **Limitación de tasa** - Protección contra ataques de fuerza bruta en los endpoints de autenticación
- **Monitorización de seguridad** - Monitorización continua de actividades sospechosas y accesos no autorizados
- **Actualizaciones regulares** - Aplicación oportuna de correcciones y actualizaciones de seguridad

### Retención de Datos

- **Cuentas activas** - Retenemos sus datos mientras su cuenta esté activa, con excepción de las grabaciones indicadas a continuación
- **Grabaciones de sesión y de evaluación** - Una grabación que el terapeuta sube para generar un informe se elimina aproximadamente un día después de que se genere el informe, o antes si el terapeuta confirma el informe. Si no se puede generar el informe, o si sigue siendo un borrador, la grabación se elimina 30 días después de la subida. La transcripción y el informe se conservan como parte de la historia clínica
- **Conversaciones de práctica grabadas** - El audio y el vídeo guardados de una conversación de práctica se conservan mientras la cuenta esté activa, para que el paciente y su terapeuta puedan volver a escucharlos
- **Grabaciones de práctica** - Las grabaciones que el paciente hace durante los ejercicios se conservan mientras la cuenta esté activa, para que el paciente y su terapeuta puedan seguir la evolución a lo largo del tiempo
- **Cuentas inactivas** - Si su cuenta está inactiva durante 2 años, podemos eliminar sus datos previo aviso
- **Retención legal** - Podemos retener determinados datos durante más tiempo si lo exige la ley o para fines comerciales legítimos (p. ej.: prevención de fraude, litigios)
- **Solicitudes de eliminación** - Puede solicitar la eliminación de sus datos en cualquier momento (consulte la sección Sus Derechos)
- **Copias de seguridad** - Los datos eliminados pueden persistir en copias de seguridad hasta 90 días antes de su eliminación permanente

## Sus Derechos

En virtud del Reglamento General de Protección de Datos (RGPD), tiene los siguientes derechos respecto a su información personal:

### 1. Acceso y Portabilidad

- **Acceso** - Solicitar una copia de la información personal que tenemos sobre usted
- **Portabilidad de datos** - Recibir sus datos en un formato estructurado y legible por máquina (JSON)
- **Panel de la cuenta** - Ver sus grabaciones e historial de ejercicios directamente en la plataforma. Los terapeutas también pueden ver y descargar los informes de sesión de sus pacientes

### 2. Rectificación y Actualización

- **Actualizaciones de perfil** - Actualizar su nombre, correo electrónico, contraseña y preferencia de idioma en los Ajustes de la Cuenta
- **Rectificación de datos** - Solicitar la corrección de información inexacta o incompleta
- **Edición de informes** - Los logopedas pueden editar informes en borrador antes de finalizarlos

### 3. Supresión y Limitación

- **Eliminación de la cuenta** - Elimine su cuenta y los datos asociados directamente desde la aplicación (Ajustes → Cuenta → Eliminar cuenta), o contactando con nosotros. La eliminación es permanente y no se puede deshacer desde la aplicación
- **Retención opcional de grabaciones** - Si concedió consentimiento para el entrenamiento de IA, puede elegir en el momento de la eliminación conservar sus grabaciones para el entrenamiento de modelos. Se eliminan su ID de usuario, nombre, nombres de archivo, transcripciones y notas del logopeda, y se conserva el audio. Como una voz puede seguir identificando a quien habla, estas grabaciones siguen siendo datos personales, conservados con su consentimiento para el entrenamiento. Si no concedió este consentimiento, las grabaciones se eliminan junto con su cuenta
- **Eliminación de grabaciones** - Eliminar grabaciones individuales de audio/vídeo, lo que también elimina el fichero almacenado
- **Eliminación de informes** - Eliminar informes específicos (solo logopedas)
- **Limitación del tratamiento** - Solicitar que dejemos de tratar sus datos (con algunas excepciones por requisitos legales)
- **Retirar consentimiento de entrenamiento** - Puede retirar su consentimiento en cualquier momento en Ajustes → Datos de entrenamiento, o enviando un correo a **support@upspeech.app**. Retirar el consentimiento no deshace el entrenamiento ya realizado con sus grabaciones, que se identifican con un código en lugar de su nombre. A partir de ese momento, no se utiliza ninguna de sus grabaciones. Para inquietudes más amplias, contáctenos en **support@upspeech.app**

### 4. Oposición y Retirada

- **Oponerse al tratamiento** - Oponerse a determinados usos de sus datos (p. ej.: comunicaciones de marketing, aunque actualmente no enviamos correos electrónicos de marketing)
- **Retirar el consentimiento** - Retirar el consentimiento para el tratamiento cuando el consentimiento sea la base legal
- **Baja** - Darse de baja de correos electrónicos no esenciales utilizando el enlace de cancelación de suscripción

### 5. Reclamación

- **Autoridad de control** - Presentar una reclamación ante la Comissão Nacional de Proteção de Dados (CNPD) de Portugal o ante la autoridad de protección de datos de su país
- **Contáctenos** - Póngase en contacto con nosotros directamente con cuestiones de privacidad en support@upspeech.app

**Para ejercer estos derechos**, envíenos un correo electrónico a **support@upspeech.app** con su solicitud. Responderemos en un plazo de 30 días.

## Niños y Jóvenes

Normalmente, los niños no tienen cuenta propia en UpSpeech. El logopeda del niño crea un registro de paciente para él, y uno de los padres o el tutor vincula su propia cuenta a ese registro. Quien se vincula acepta la responsabilidad de cada niño al que se vincula y hace la práctica junto con él. El niño puede tocar la pantalla durante un ejercicio, con el adulto al lado, pero nunca inicia sesión.

El logopeda puede dar a un adolescente su propia cuenta cuando considera que el adolescente puede gestionar su práctica por sí mismo. Un adolescente con cuenta utiliza UpSpeech como cualquier otro paciente, y el resto de esta política se le aplica.

Si uno de los padres graba la práctica del niño, la grabación es solo de audio. No se transcribe, no se analiza con IA y nunca se utiliza para entrenar modelos. Una grabación de sesión que suba el terapeuta de su hijo es distinta: se transcribe para que el terapeuta reciba un borrador de informe, y sigue sin utilizarse nunca para entrenar modelos.

La sección siguiente está escrita para los padres o el tutor.

## Si Acompaña la Práctica de un Niño

### Quién Es Responsable de los Datos de su Hijo

La clínica de su hijo es la responsable del tratamiento de sus datos, o su logopeda, si trabaja por cuenta propia. UpSpeech trata esos datos por cuenta de la clínica, como encargado del tratamiento, para que la aplicación funcione. UpSpeech es la responsable del tratamiento de su propia cuenta.

### Qué Guardamos sobre su Hijo

- El registro de paciente que crea el logopeda de su hijo
- Su vínculo con su hijo, con la fecha en que aceptó la responsabilidad y la versión de la declaración de responsabilidad que aceptó
- Si consintió las grabaciones, para cada niño
- La práctica que hacen juntos: qué ejercicios, cuándo y cómo fueron
- Las grabaciones que haga, si las hay

### Quién Puede Verlo

El logopeda de su hijo y su clínica. Los proveedores que figuran en nuestra [página de Subencargados](/es/subprocessors/) tratan los datos solo para que la aplicación funcione.

### Grabaciones

Es el adulto quien pulsa grabar, y solo se capta audio. Da su consentimiento para cada niño antes de la primera grabación. La grabación se guarda para la clínica de su hijo, donde su logopeda puede escucharla.

### Lo Que Nunca Hacemos

- No transcribimos una grabación que haga de su hijo ni la analizamos con IA. No llega a ningún proveedor de voz a texto ni de IA.
- Nunca utilizamos los datos de su hijo para entrenar modelos.
- El asistente de chat para padres recibe la edad de su hijo, nunca su nombre.

### Cuánto Tiempo los Guardamos

Como se describe en Retención de Datos, más arriba.

### Ejercer los Derechos de su Hijo

Puede ejercer en nombre de su hijo los derechos descritos en Sus Derechos. Pídalo a la clínica de su hijo, o escriba a **support@upspeech.app**.

### Cuando su Hijo Crezca

El registro de su hijo no se convierte en una cuenta propia, y nada cambia en un cumpleaños. Cuando su hijo esté preparado para gestionar su propia práctica, su logopeda puede crearle una cuenta, y el resto de esta política se aplica entonces a esa cuenta. El registro de la práctica que hicieron juntos se queda en la clínica, como se describe en Retención de Datos.

## Transferencias Internacionales de Datos

UpSpeech tiene su sede en Portugal, en la Unión Europea, y nuestros servidores, base de datos y almacenamiento de ficheros están en la UE. Algunos proveedores tratan datos fuera de la UE, incluido en Estados Unidos. Nuestra [página de Subencargados](/es/subprocessors/) indica dónde trata los datos cada uno.

Cuando los datos se transfieren fuera del Espacio Económico Europeo (EEE), la transferencia se basa en una decisión de adecuación de la Comisión Europea, como el Marco de Privacidad de Datos UE-EE. UU. cuando el proveedor está certificado conforme a él, o en las Cláusulas Contractuales Tipo de la Comisión.

Si accede a nuestra plataforma desde fuera de la UE, tenga en cuenta que su información se almacena en la Unión Europea, que cuenta con normas estrictas de protección de datos en virtud del Reglamento General de Protección de Datos (RGPD).

## Base Legal para el Tratamiento (RGPD)

UpSpeech tiene su sede en Portugal y está sujeta al Reglamento General de Protección de Datos (RGPD). Tratamos sus datos personales sobre las siguientes bases legales:

- **Contrato** - Tratamiento necesario para prestar nuestros servicios en virtud de nuestros Términos de Servicio
- **Intereses legítimos** - Para prevención de fraude, seguridad, análisis y mejora del servicio, incluidos los totales diarios que nuestros servidores envían a PostHog, sin nombre, cuenta ni clínica
- **Consentimiento** - Para actividades de tratamiento específicas en las que solicitamos su consentimiento (p. ej.: carga de grabaciones, análisis de producto, incluidos los eventos que nuestros servidores envían a PostHog sobre quienes dijeron que sí)
- **Obligación legal** - Para cumplir leyes y normativas aplicables

Sus derechos en virtud del RGPD se describen en la sección "Sus Derechos" anterior.

### Contacto de Protección de Datos

Para consultas relacionadas con el RGPD, contáctenos en **support@upspeech.app**.

Nuestra autoridad de control es la Comissão Nacional de Proteção de Dados (CNPD), Portugal.

## Cookies y Tecnologías de Seguimiento

UpSpeech utiliza tecnologías de seguimiento mínimas:

### Almacenamiento Local

Almacenamos lo siguiente en el localStorage de su navegador:

- **Token de autenticación** - Token JWT para mantener su sesión (expira a los 15 minutos y se renueva mientras usa la aplicación; la sesión se cierra tras 7 días sin uso)
- **Datos del perfil del usuario** - Copia en caché de su información de usuario para cargas de página más rápidas
- **Preferencia de idioma** - El idioma de interfaz seleccionado

En nuestras aplicaciones móviles, la información equivalente (token de autenticación, perfil en caché y preferencia de idioma) se almacena en el almacenamiento seguro del dispositivo (Keychain en iOS, Keystore en Android) en lugar del localStorage del navegador.

### Cookies de Análisis

Utilizamos cookies de análisis (Google Analytics, Microsoft Clarity, PostHog) para comprender cómo los usuarios interactúan con nuestra plataforma. Estas cookies solo se establecen con su consentimiento explícito. No utilizamos cookies con fines publicitarios o de seguimiento, y no participamos en redes de publicidad comportamental. Para más detalles, consulte nuestra [Política de Cookies](/es/cookies/). En las aplicaciones móviles, el SDK de PostHog solo se inicia después de que esté de acuerdo, y guarda su ID aleatorio del dispositivo en el almacenamiento de la propia aplicación.

### Ajustes del Navegador

Puede borrar el localStorage en cualquier momento a través de los ajustes de su navegador. Tenga en cuenta que borrar el localStorage cerrará su sesión en la plataforma.

Para más detalles, consulte nuestra [Política de Cookies](/es/cookies/).

## Cambios en Esta Política de Privacidad

Podemos actualizar esta Política de Privacidad periódicamente para reflejar cambios en nuestras prácticas, tecnología, requisitos legales u otros factores. Le notificaremos de cualquier cambio material mediante:

- **Notificación por correo electrónico** - Enviando un correo electrónico a la dirección asociada a su cuenta
- **Aviso en la plataforma** - Mostrando un aviso destacado dentro de la plataforma
- **Fecha de Última Actualización** - Actualizando la fecha de "Última Actualización" en la parte superior de esta política

Su uso continuado de UpSpeech tras la fecha de entrada en vigor de los cambios constituye su aceptación de la Política de Privacidad actualizada. Si no está de acuerdo con los cambios, por favor deje de utilizar la plataforma.

## Contáctenos

Si tiene preguntas, inquietudes o solicitudes relativas a esta Política de Privacidad o a nuestras prácticas de datos, por favor contáctenos:

**Correo electrónico:** support@upspeech.app
**LinkedIn:** [https://www.linkedin.com/company/upspeech/](https://www.linkedin.com/company/upspeech/)
**Plataforma:** Utilice el enlace "Soporte" en el pie de página de la plataforma para enviar una solicitud de soporte

Responderemos a su consulta en un plazo de 30 días.

---

**Gracias por confiar en UpSpeech con sus datos. Estamos comprometidos con la protección de su privacidad y con proporcionar una plataforma segura y eficaz para la logopedia.**
