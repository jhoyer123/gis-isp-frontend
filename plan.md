Actúa como un ingeniero de software senior especializado en React, TypeScript, arquitectura frontend y refactorización segura de proyectos existentes.

Necesito realizar una refactorización de nomenclatura en todo mi proyecto frontend GIS FTTH, desarrollado con React, TypeScript, TanStack Query, React Hook Form, Zod y shadcn/ui.

### OBJETIVO

Unificar toda la nomenclatura técnica del frontend en **inglés**, manteniendo intactos los contratos de comunicación con mi backend Spring Boot, que utiliza nombres en español.

Esta refactorización debe cambiar exclusivamente la nomenclatura del código, sin modificar el comportamiento de la aplicación.

### 1. ELEMENTOS QUE DEBEN CONVERTIRSE A INGLÉS

Analiza y renombra, cuando corresponda:

- Carpetas y directorios del proyecto.
- Archivos `.ts` y `.tsx`.
- Componentes React.
- Interfaces y tipos TypeScript internos.
- Funciones y métodos internos.
- Variables y constantes internas.
- Hooks personalizados.
- Servicios frontend y nombres de funciones de consulta.
- Esquemas Zod y sus identificadores.
- Props internas de los componentes.
- Parámetros internos.
- Nombres de utilidades y helpers.
- Comentarios técnicos escritos en español, cuando resulte conveniente.

Ejemplos:

- `features/usuarios` → `features/users`
- `features/clientes` → `features/clients`
- `features/perfil` → `features/profile`
- `features/recuperacion` → `features/recovery`
- `usuario.service.ts` → `user.service.ts`
- `usuario.schema.ts` → `user.schema.ts`
- `usuarioColumns.tsx` → `userColumns.tsx`
- `obtenerUsuarios()` → `getUsers()`
- `guardarCambios()` → `saveChanges()`

Utiliza convenciones estándar:

- `PascalCase` para componentes, clases, interfaces y tipos.
- `camelCase` para variables, funciones, hooks y propiedades internas.
- Nombres de archivos y directorios consistentes con las convenciones existentes de React y TypeScript.

### 2. ELEMENTOS QUE DEBEN PERMANECER EN ESPAÑOL

**Esta es la regla más importante: NO modificar los contratos de comunicación con Spring Boot.**

Debes conservar exactamente los nombres originales de:

- Propiedades JSON enviadas o recibidas desde la API.
- Campos de entrada y salida.
- Parámetros de consulta utilizados por el backend.
- Nombres de parámetros de rutas cuando formen parte del contrato API.
- Identificadores de permisos y roles recibidos desde el backend.
- Valores de enumeraciones definidos por el backend.
- Códigos de error y demás identificadores compartidos con el servidor.
- Nombres de campos esperados por las validaciones de la API.

Por ejemplo:

```typescript
// Correcto
interface UserResponse {
  id: string;
  nombreUsuario: string;
  fechaCreacion: string;
  dosFactoresHabilitado: boolean;
}
```

No modificar `nombreUsuario` a `username` ni `fechaCreacion` a `createdAt` si esas propiedades vienen directamente del backend.

Cuando una función trabaje con esos datos, puede tener un nombre técnico en inglés:

```typescript
async function getUserProfile(): Promise<UserResponse> {
  // Consumir el endpoint existente sin modificar su contrato.
}
```

No es necesario traducir los datos a inglés. Deben poder utilizarse directamente desde los componentes React.

### 3. FORMULARIOS Y VALIDACIONES

Presta especial atención a React Hook Form y Zod.

Los nombres de propiedades que se envían al backend deben conservarse exactamente.

Ejemplo:

```typescript
const userSchema = z.object({
  nombreUsuario: z.string().min(1),
  telefono: z.string(),
});
```

El identificador `userSchema` está en inglés, pero los campos se mantienen en español.

No modificar los nombres utilizados en `register()`, `Controller`, `defaultValues`, `setValue()`, `watch()`, `errors` y demás operaciones que dependen de los campos del formulario.

Si existen campos puramente visuales o internos, pueden renombrarse al inglés siempre que no afecten al contrato.

### 4. INTERFAZ VISIBLE PARA EL USUARIO

La interfaz del sistema debe permanecer completamente en español.

No traducir:

- Títulos de páginas.
- Etiquetas de formularios.
- Mensajes de validación.
- Notificaciones.
- Textos de botones.
- Mensajes de error.
- Elementos de navegación.

Ejemplo: el componente puede llamarse `ChangePasswordForm`, pero el botón debe seguir mostrando «Cambiar contraseña».

### 5. REFACTORIZACIÓN SEGURA

Antes de modificar el código:

1. Analiza la estructura completa del proyecto.
2. Identifica las carpetas, archivos, variables y funciones que requieren cambios.
3. Distingue los identificadores internos de los nombres pertenecientes al contrato API.
4. Conserva la arquitectura y las funcionalidades existentes.

Durante la refactorización:

- Actualiza todos los imports y exports afectados.
- Actualiza referencias entre componentes, hooks, servicios y utilidades.
- Conserva los endpoints y la estructura de las peticiones HTTP.
- No modifiques la lógica de autenticación, JWT, Refresh Tokens ni 2FA.
- No alteres las configuraciones de TanStack Query ni sus mecanismos de invalidación.
- No alteres la lógica de negocio.
- No introduzcas nuevas dependencias innecesarias.
- No cambies la estructura arquitectónica salvo lo estrictamente necesario para renombrar.
- No modifiques archivos generados como `dist` ni dependencias de `node_modules`.
- Evita renombrar claves persistidas en almacenamiento local o cookies, así como rutas públicas, sin analizar sus efectos de compatibilidad.
- Si un identificador tiene dependencias externas o no puedes determinar si forma parte del contrato, consérvalo y repórtalo.

### 6. VERIFICACIÓN FINAL

Después de realizar los cambios:

1. Ejecuta la comprobación de tipos de TypeScript.
2. Ejecuta el linter si está configurado.
3. Ejecuta el build de producción.
4. Corrige los errores derivados de la refactorización.
5. Comprueba que los datos enviados y recibidos por la API no hayan cambiado.
6. Verifica que no queden imports rotos ni referencias a nombres antiguos.

### 7. RESULTADO ESPERADO

Quiero un frontend con una nomenclatura técnica uniforme en inglés, mientras que los contratos de datos con Spring Boot permanecen en español.

Al finalizar, proporciona un resumen breve de:

- Carpetas y archivos renombrados.
- Componentes, hooks, servicios y funciones renombrados.
- Elementos conservados en español por pertenecer al contrato API.
- Resultado de las verificaciones realizadas.
- Posibles problemas que requieran revisión manual.

**IMPORTANTE:** realiza una refactorización real de los archivos del proyecto, no solamente recomendaciones. Conserva todas las funcionalidades existentes. La prioridad absoluta es no romper la comunicación con el backend ni modificar el comportamiento del sistema actual.