# AGENTS.md — Frontend GIS ISP

## 1. Objetivo y principios generales

Desarrollar y mantener un frontend profesional, responsive, accesible, consistente y fácil de mantener.

Prioridades:

1. Reutilizar componentes, hooks, funciones y estilos existentes.
2. Mantener una identidad visual coherente en toda la aplicación.
3. Usar TypeScript correctamente y aprovechar el tipado para prevenir errores.
4. Separar presentación, lógica de interfaz, acceso a datos y utilidades.
5. Mantener una arquitectura sencilla, escalable y proporcional al proyecto.
6. Evitar duplicación, dependencias innecesarias, sobreingeniería y cambios fuera del alcance solicitado.
7.  SIEMPRE TRABAJAMOS CON pnpm

Antes de crear o modificar código, revisar la estructura existente y respetar las convenciones del proyecto. No asumir que una funcionalidad, componente o utilidad no existe sin comprobarlo.

## 2. Stack tecnológico

Respetar las tecnologías y versiones instaladas en `package.json`:

- React 19 y TypeScript.
- Vite.
- Tailwind CSS 4.
- shadcn/ui y los componentes existentes basados en Base UI.
- React Router para navegación.
- TanStack Query para consultas y sincronización de datos del servidor.
- Axios para las peticiones HTTP.
- React Hook Form y Zod para formularios y validaciones.
- Lucide React para iconografía.
- Sonner para notificaciones.

Consultar la documentación oficial correspondiente a las versiones instaladas cuando sea necesario. No aplicar APIs, patrones o configuraciones de versiones anteriores por costumbre.

No introducir librerías nuevas cuando las dependencias actuales ya resuelvan la necesidad.

## 3. Identidad visual y estilos

### 3.1. Fuente de verdad de los estilos

Los estilos globales y los tokens CSS existentes son la fuente de verdad para la apariencia de la aplicación.

- Usar la paleta `slate` como referencia visual preferida.
- Reutilizar las variables CSS y los tokens semánticos de shadcn/ui.
- Revisar primero los estilos globales, el tema y los componentes existentes.
- Mantener consistencia en colores, tipografía, bordes, radios, sombras, espaciado y estados interactivos.
- No definir una identidad visual diferente para cada página o funcionalidad.

En Tailwind, preferir las clases semánticas disponibles, como:

- `bg-background`
- `text-foreground`
- `bg-card`
- `text-card-foreground`
- `bg-muted`
- `text-muted-foreground`
- `bg-primary`
- `text-primary-foreground`
- `border-border`
- `ring-ring`
- `bg-destructive`
- `text-destructive`

Utilizar las clases que correspondan al contexto y estén soportadas por la configuración existente.

**No utilizar colores arbitrarios cuando exista un token adecuado.** Evitar introducir valores como `#64748b`, `bg-slate-200` o `text-gray-500` directamente en múltiples componentes para representar colores que ya deberían estar centralizados.

Las clases de paleta directa pueden utilizarse cuando exista una necesidad justificada que no cubran los tokens semánticos, pero no deben sustituir al sistema de temas.

### 3.2. Dark mode y temas

- Respetar la configuración actual del tema y sus variables CSS.
- No codificar colores de fondo o texto que impidan una correcta adaptación entre modo claro y oscuro.
- Preferir tokens semánticos frente a pares de clases `dark:` repetidos por toda la aplicación.
- No crear sistemas paralelos de temas ni duplicar variables existentes.
- Verificar que los nuevos componentes sean compatibles con los temas disponibles.

Si se necesita un color nuevo de uso general, evaluar primero si corresponde añadir o ajustar un token centralizado en lugar de repetir valores locales.

### 3.3. Coherencia de los componentes

Mantener criterios uniformes para:

- Títulos, subtítulos y textos secundarios.
- Botones y sus variantes.
- Campos de entrada, etiquetas, mensajes de error y ayudas.
- Tarjetas, paneles y contenedores.
- Tablas, paginación y acciones por fila.
- Diálogos, alertas, menús y desplegables.
- Estados vacíos, indicadores de carga y errores.
- Espaciado, bordes, radios y jerarquía visual.

Preferir las variantes existentes de shadcn/ui antes de crear variantes nuevas.

No añadir gradientes, animaciones llamativas, sombras excesivas, colores decorativos o estilos particulares sin una necesidad de diseño concreta.

Las animaciones deben ser discretas, funcionales y respetar `prefers-reduced-motion` cuando corresponda.

## 4. Diseño responsive obligatorio

Toda pantalla y componente nuevo o modificado debe funcionar correctamente en móvil, tablet y escritorio.

No considerar terminado un componente solo porque se vea bien en escritorio.

### Reglas

- Diseñar primero para pantallas pequeñas y ampliar progresivamente mediante breakpoints.
- Utilizar Flexbox, Grid y las utilidades responsive de Tailwind según corresponda.
- Evitar anchos y alturas fijos que provoquen desbordamientos.
- Usar `min-w-0`, `min-w-full`, `w-full`, `max-w-*` y otras utilidades cuando resuelvan necesidades reales del layout.
- Permitir que los formularios pasen de varias columnas a una sola cuando el espacio sea insuficiente.
- Evitar desbordamiento horizontal en páginas, diálogos, tablas y tarjetas.
- Mantener botones, etiquetas y campos utilizables en pantallas táctiles.
- Adaptar márgenes, padding, tamaños y distribución de acciones al espacio disponible.
- Mantener una jerarquía visual clara sin sacrificar información importante.

### Componentes que requieren atención especial

**Tablas:** comprobar si pueden reducir columnas, permitir desplazamiento horizontal localizado o adoptar una presentación alternativa en móvil. No ocultar información importante sin una razón funcional.

**Formularios:** adaptar columnas, botones y acciones; evitar campos demasiado estrechos o diálogos que excedan la pantalla.

**Diálogos y menús:** controlar su ancho, altura, contenido desplazable y posición en pantallas pequeñas.

**Navegación y dashboards:** evitar que el menú, encabezado, contenido principal y paneles se superpongan o generen scroll horizontal.

**Textos largos:** permitir que direcciones, correos, identificadores y otros valores extensos se ajusten o se trunquen de forma controlada, conservando el acceso al dato completo cuando sea necesario.

No utilizar breakpoints o reglas responsive innecesarias. Elegirlos según el contenido y el comportamiento esperado.

## 5. Componentes reutilizables

Antes de crear un componente, buscar si existe uno equivalente en el proyecto.

Reutilizar los componentes existentes de shadcn/ui y sus variantes siempre que cubran la necesidad.

Crear componentes compartidos cuando exista una necesidad real de reutilización, consistencia o simplificación.

Posibles componentes compartidos:

- PageHeader.
- PageContainer.
- ConfirmDialog.
- EmptyState.
- LoadingState.
- ErrorState.
- Campos de formulario reutilizables.
- Controles de paginación.
- Componentes de tablas y acciones comunes.

Estos son ejemplos, no una obligación de implementarlos todos.

### Reglas

- Un componente debe tener una responsabilidad clara.
- Utilizar props tipadas y explícitas.
- Evitar componentes excesivamente grandes con múltiples responsabilidades.
- No crear un componente genérico complejo para resolver un único caso sencillo.
- No duplicar componentes que ya resuelvan el mismo problema.
- No introducir abstracciones prematuras por una reutilización hipotética.
- Mantener accesibilidad, estilos y comportamiento coherentes entre usos.
- Cuando un componente sea específico de una funcionalidad, mantenerlo cerca de esa funcionalidad en lugar de colocarlo automáticamente en una carpeta global.

## 6. Organización del código

Organizar el proyecto según la estructura existente, priorizando una separación clara por funcionalidades.

Una estructura orientativa es:

```text
src/
├── app/
│   ├── router/
│   └── providers/
├── components/
│   ├── ui/
│   └── shared/
├── features/
│   └── nombre-feature/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── schemas/
│       ├── types/
│       └── pages/
├── hooks/
├── layouts/
├── lib/
├── services/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

Esta estructura es una referencia, no una orden de reorganizar el proyecto existente.

- `components/ui/`: componentes base y primitivas de interfaz, incluidos los generados o adaptados desde shadcn/ui.
- `components/shared/`: componentes de interfaz compartidos por varias funcionalidades.
- `features/`: código específico de cada funcionalidad.
- `hooks/`: hooks realmente compartidos entre distintas funcionalidades.
- `layouts/`: estructuras generales de página y navegación.
- `lib/`: configuración de librerías y funciones base reutilizables, como la instancia de Axios.
- `services/`: servicios compartidos de infraestructura o acceso HTTP, si corresponde a la arquitectura existente.
- `types/`: tipos compartidos entre funcionalidades.
- `utils/`: funciones puras y genéricas que no pertenecen a una funcionalidad concreta.
- `app/`: configuración global de la aplicación, rutas y providers, cuando corresponda.

No duplicar responsabilidades entre carpetas. Por ejemplo, no crear varios clientes HTTP, ni repartir la misma lógica de petición entre páginas, hooks y servicios.

Mantener los tipos y esquemas específicos de una funcionalidad cerca de ella. Moverlos a una carpeta global únicamente cuando se compartan realmente.

No reorganizar archivos existentes solo para ajustarlos a esta estructura si la organización actual ya es clara y funcional.

## 7. Funciones y lógica reutilizable

Antes de escribir una función nueva, buscar si ya existe una utilidad equivalente.

Ubicar cada función según su responsabilidad:

- `lib/`: configuración y abstracciones fundamentales de librerías.
- `utils/`: funciones puras y genéricas, independientes de una funcionalidad.
- `hooks/`: lógica reutilizable que necesita estado, efectos u otras capacidades de React.
- `features/*/services/`: operaciones de acceso a datos específicas de una funcionalidad.
- `features/*/schemas/`: esquemas de validación específicos.
- `features/*/types/`: tipos específicos de una funcionalidad.

### Buenas prácticas

- Preferir funciones pequeñas, con nombres descriptivos y responsabilidades claras.
- Evitar duplicar lógica de transformación, formateo, validación o tratamiento de respuestas.
- Mantener las funciones puras cuando sea posible.
- No introducir dependencias del navegador o de React en utilidades que no las necesitan.
- Evitar archivos gigantes de utilidades que agrupen funciones sin relación.
- No crear una función genérica solo para ocultar una operación sencilla que se utiliza una única vez, salvo que mejore claramente su legibilidad.
- Evitar que las funciones compartidas dependan de detalles particulares de una pantalla.

## 8. React y TypeScript

Aplicar las buenas prácticas actuales de React y TypeScript sin añadir complejidad innecesaria.

### React

- Utilizar componentes funcionales y hooks.
- Separar la presentación de la lógica cuando esto mejore la claridad o permita reutilizarla.
- Mantener las props explícitas y tipadas.
- Usar `key` estables al renderizar listas.
- Evitar mutaciones directas del estado.
- Evitar efectos que puedan sustituirse por cálculos derivados durante el renderizado.
- No usar `useEffect` para sincronizar estados que pueden derivarse de props o del estado existente.
- No introducir estado duplicado que pueda desincronizarse.
- Respetar las reglas de los hooks.
- Evitar componentes gigantes que mezclen formularios, peticiones, tablas, diálogos y múltiples flujos de negocio.

### TypeScript

- Evitar `any`; preferir tipos explícitos, `unknown` cuando corresponda y un estrechamiento seguro de tipos.
- No usar aserciones de tipo para ocultar errores reales.
- No utilizar `@ts-ignore` como solución habitual.
- No abusar de `as` para forzar la compilación.
- Inferir tipos cuando la inferencia sea correcta y legible.
- Reutilizar tipos compartidos en lugar de duplicarlos.
- Evitar interfaces o tipos redundantes que no aporten claridad.
- Mantener compatibilidad con la configuración de TypeScript existente.

No cambiar las configuraciones del compilador para silenciar errores que deban corregirse en el código.

### Optimización

No utilizar `useMemo`, `useCallback` o `memo` indiscriminadamente.

Aplicarlos cuando exista una razón concreta relacionada con el rendimiento, la identidad de referencias o el comportamiento de componentes dependientes de esas referencias.

Priorizar código correcto, legible y mantenible antes que microoptimizaciones prematuras.

## 9. Peticiones HTTP y manejo de datos

Centralizar la configuración HTTP compartida en el cliente Axios existente.

- No crear instancias de Axios por pantalla.
- Reutilizar la configuración común de base URL, headers, interceptores y autenticación cuando corresponda.
- Mantener las operaciones HTTP fuera de los componentes de presentación.
- Evitar peticiones duplicadas y efectos innecesarios.
- Mantener los tipos de las respuestas y solicitudes.
- No asumir que una respuesta HTTP tiene un tipo determinado sin una definición o validación adecuada.

Utilizar TanStack Query para gestionar el estado del servidor cuando corresponda.

- Reutilizar las convenciones existentes de `queryKey`.
- Centralizar y mantener consistentes las claves de consultas relacionadas.
- Invalidar o actualizar las consultas afectadas después de una mutación exitosa.
- Evitar invalidaciones indiscriminadas de toda la caché.
- Gestionar estados de carga, error y ausencia de datos.
- Evitar duplicar en `useState` datos que ya se gestionan adecuadamente mediante TanStack Query.
- No añadir caché manual cuando la solución existente ya cubre la necesidad.

No introducir estrategias complejas de caché u optimizaciones de consultas sin un problema concreto que las justifique.

## 10. Formularios y validaciones

Utilizar React Hook Form y Zod según las convenciones existentes.

- Mantener los esquemas de validación separados cuando su complejidad o reutilización lo justifique.
- Reutilizar esquemas compartidos cuando representen las mismas reglas de negocio.
- No duplicar reglas entre validaciones equivalentes del frontend.
- Mostrar mensajes de error claros y asociados al campo correspondiente.
- Mantener etiquetas accesibles.
- Deshabilitar acciones cuando sea necesario para prevenir envíos duplicados.
- Mostrar estados de envío y errores de la operación.
- No limpiar o reiniciar un formulario de forma que se pierdan datos del usuario ante un error inesperado.
- No asumir que la validación del frontend sustituye a la validación del backend.

Para formularios de creación y edición, compartir esquemas o componentes cuando las reglas sean realmente comunes, permitiendo diferencias justificadas entre ambos flujos.

## 11. Estados de interfaz y experiencia de usuario

Toda pantalla que dependa de datos asíncronos debe gestionar adecuadamente los estados que correspondan:

- Carga inicial.
- Carga durante una operación.
- Datos disponibles.
- Resultado vacío.
- Error recuperable.
- Operación exitosa.
- Operación fallida.

### Reglas

- Evitar pantallas en blanco cuando una petición falla.
- No mostrar datos ficticios como si fueran datos reales.
- No mostrar mensajes de éxito antes de confirmar que la operación terminó correctamente.
- Utilizar Sonner para notificaciones cuando sea apropiado y de acuerdo con las convenciones existentes.
- Evitar notificaciones redundantes para un mismo error.
- Usar confirmaciones para acciones destructivas o difíciles de revertir.
- Mantener consistencia en los textos y las acciones disponibles.
- Evitar que los estados de carga provoquen saltos visuales innecesarios.
- Mantener los mensajes de error comprensibles para el usuario, sin exponer detalles internos del servidor.

## 12. Accesibilidad e interacción

- Utilizar elementos HTML semánticos.
- Preferir botones reales para acciones y enlaces reales para navegación.
- Mantener etiquetas asociadas a los campos.
- Asegurar que los controles puedan utilizarse con teclado.
- No eliminar los indicadores visibles de foco sin una alternativa accesible.
- Proporcionar nombres accesibles a los botones que solo contienen iconos.
- No utilizar únicamente el color para comunicar errores, estados o resultados.
- Respetar los patrones de accesibilidad de los componentes de shadcn/ui y Base UI existentes.
- Evitar elementos interactivos anidados incorrectamente.
- Mantener un contraste suficiente entre texto, fondo y elementos interactivos.

## 13. Convenciones de código

- Usar nombres descriptivos y consistentes.
- Mantener el estilo de imports y exports establecido por el proyecto.
- Evitar archivos con múltiples responsabilidades.
- Evitar lógica duplicada y condiciones innecesariamente complejas.
- Eliminar imports, variables y código realmente innecesarios.
- No dejar código comentado, bloques muertos o soluciones temporales sin justificación.
- Añadir comentarios solo cuando expliquen una decisión o comportamiento que no sea evidente.
- No escribir comentarios que repitan literalmente lo que hace cada línea.
- Evitar comentarios extensos que simplemente documenten código autoexplicativo.
- No modificar archivos no relacionados con la tarea solicitada.

No introducir nuevas convenciones de nombres o patrones si ya existe una convención consistente en el proyecto.

## 14. Seguridad en el frontend

- No almacenar secretos del servidor ni claves privadas en el código del frontend.
- Recordar que las variables `VITE_*` quedan expuestas al cliente.
- No confiar en el frontend como mecanismo de autorización.
- No permitir que la ocultación de botones sustituya a los controles de acceso del backend.
- No registrar contraseñas, tokens ni datos sensibles en logs.
- No mostrar información interna innecesaria en errores.
- Mantener el manejo de autenticación consistente con la arquitectura existente.

## 15. Reutilizables y documentación del proyecto

Antes de crear componentes, hooks, funciones o servicios compartidos:

1. Buscar implementaciones existentes mediante las herramientas disponibles, por ejemplo `rg`, búsqueda de archivos y lectura del código.
2. Revisar si la implementación existente satisface el caso de uso.
3. Reutilizarla o extenderla si resulta apropiado.
4. Crear una alternativa nueva solo cuando exista una diferencia funcional o técnica justificada.

Si el proyecto dispone de un catálogo de reutilizables, como `docs/REUSABLES.md`, consultarlo antes de implementar nuevas soluciones compartidas y mantenerlo actualizado cuando se incorporen reutilizables importantes.

No crear documentación adicional para cada cambio trivial. Documentar decisiones, convenciones y componentes compartidos cuando ayuden realmente al mantenimiento futuro.

## 16. Flujo de trabajo del agente

Para cada tarea:

1. Comprender el objetivo y el alcance solicitado.
2. Inspeccionar los archivos relacionados y la estructura existente.
3. Identificar componentes, hooks, servicios, tipos y utilidades reutilizables.
4. Revisar los tokens CSS y patrones visuales existentes antes de definir estilos.
5. Implementar la solución siguiendo las convenciones actuales.
6. Comprobar el comportamiento responsive de los componentes afectados.
7. Revisar errores de TypeScript, imports, estados de carga y error, y posibles duplicaciones.
8. Ejecutar las comprobaciones disponibles y pertinentes.
9. Resumir los cambios realizados y señalar cualquier limitación pendiente.

No modificar la arquitectura global para resolver un problema local.

No realizar refactorizaciones masivas, migraciones de librerías o cambios de configuración no solicitados, salvo que sean imprescindibles y estén justificados.

## 17. Verificación y calidad

Utilizar los scripts existentes en `package.json`.

- `pnpm build`: comprobar tipos y generar la compilación de producción.
- `pnpm lint`: comprobar las reglas de ESLint.

Ejecutar las comprobaciones pertinentes después de cambios significativos y corregir los errores introducidos por la implementación.

No afirmar que una comprobación fue exitosa si no se ejecutó.

No añadir Playwright, Selenium, nuevas herramientas de pruebas ni infraestructura de testing si el proyecto no las utiliza y la tarea no lo requiere.

No instalar dependencias para resolver problemas que pueden solucionarse con las herramientas existentes.

## 18. Criterios para considerar terminado un cambio

Un cambio está listo cuando:

- Cumple el requerimiento solicitado.
- Respeta la arquitectura y las convenciones existentes.
- Reutiliza las implementaciones disponibles cuando corresponde.
- Mantiene una identidad visual coherente con shadcn/ui y la paleta `slate`.
- Utiliza tokens CSS apropiados y no introduce colores arbitrarios innecesarios.
- Funciona en móvil, tablet y escritorio.
- No perjudica el modo claro u oscuro existente.
- Mantiene tipos correctos y un manejo apropiado de estados y errores.
- No introduce duplicaciones, dependencias ni abstracciones injustificadas.
- Pasa las comprobaciones pertinentes que se hayan ejecutado.
- No contiene cambios ajenos al alcance solicitado.

**Regla final:** priorizar siempre la solución más sencilla que cumpla correctamente el requerimiento, mantenga la consistencia visual y funcional del sistema y permita extenderlo sin duplicar código ni introducir complejidad innecesaria.