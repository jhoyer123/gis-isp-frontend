# Componentes y contratos compartidos

| Ruta | API y propósito |
| --- | --- |
| `src/api/axiosClient.ts` | `axiosClient`: antes de cada escritura consulta `/auth/csrf` y adjunta la cabecera indicada por el backend. Solo comparte la consulta en curso entre solicitudes concurrentes; no conserva el token entre operaciones ni reintenta escrituras fallidas. Si falla la obtención del CSRF, no envía la escritura. |
| `src/utils/errorHandler.ts` | `getFriendlyErrorMessage(error: unknown)`: mensajes de negocio y validación del backend, con respuestas seguras para errores de sesión, `403`, conexión y servidor. No interpreta todo `403` como CSRF ni afirma que la operación se completó. |
| `src/features/auth/initialSetup.ts` | `getPendingSetupRoute(user)`: primero exige cambiar la contraseña; después, únicamente al propietario sin código activo, confirmar el código. Devuelve `null` cuando puede acceder al sistema. Exporta las rutas de ambos pasos. |
| `src/routes/ProtectedRoute.tsx` | Aplica los pasos obligatorios antes de montar los módulos. Permite acceder al paso pendiente sin bucles de redirección, bloquea pasos que no corresponden al usuario y ofrece reintentar errores de consulta. |
| `src/routes/PermissionRoute.tsx` | `PermissionRoute({ permission, children })` protege la navegación de módulos autenticados y redirige al dashboard si falta el permiso requerido. |
| `src/features/roles/permissionDependencies.ts` | `togglePermission(selected, code, checked)` selecciona automáticamente el permiso Ver requerido y quita los dependientes al desmarcarlo. `hasValidPermissionDependencies(selected)` comprueba las dependencias de Usuarios y Roles sin alterar los datos. |
| `src/features/auth/hooks/useCompleteLogin.ts` | Consulta `/auth/me` después del login o 2FA. Limpia los datos de la identidad anterior y conserva el código inicial únicamente en memoria, asociado al usuario. |
| `src/features/recovery/types.ts` | `initialCodeKey(userId)`: clave de TanStack Query para el código temporal. No persistir esta consulta ni incluir su contenido en URLs, historial, logs o almacenamiento del navegador. |
| `src/features/recovery/recovery.service.ts` | Generación y confirmación del código autenticado, verificación pública, restablecimiento y confirmación del nuevo código. Reutiliza el cliente Axios y CSRF existente; las confirmaciones envían `guardado: true` solo después de la declaración explícita del usuario. |
| `src/features/recovery/components/GenerateCodeForm.tsx` | Formulario de reautenticación compartido por la configuración inicial y la renovación desde el perfil. Entrega el código a `onGenerated` y admite cancelar cuando se proporciona `onCancel`. |
| `src/features/recovery/components/ConfirmCode.tsx` | Presentación, copia, impresión y confirmación compartidas por los flujos de recuperación. Permite generar otro código cuando se proporciona `onReplace`. |
| `src/features/profile/profile.schema.ts` | `changePasswordSchema`: contraseña actual, contraseña nueva distinta y confirmación; política de símbolos y límite de 72 bytes UTF-8 compatibles con el backend. |
| `src/lib/passwordValidation.ts` | `newPasswordSchema`: reglas compartidas para la contraseña nueva del perfil y el cambio obligatorio inicial. |
| `src/features/profile/profile.service.ts` | `changePasswordService(newPassword, currentPassword)`: usa `/passwords/change`. El backend revoca también la sesión actual; después debe limpiarse la caché y volver al login. |
| `src/features/auth/components/AuthPageLayout.tsx` | `AuthPageLayout`: tarjeta responsive que reutiliza los tokens del tema. |
| `src/components/common/FormPasswordField.tsx` | Campo de contraseña controlado con React Hook Form, errores accesibles y alternancia de visibilidad. |
| `src/components/common/QueryState.tsx` | `QueryLoading` y `QueryError` son estados de página reutilizables. Comprobar `isError` antes de `isPending`, y usar `isFetching` para informar de reintentos o actualizaciones. |
| `src/lib/apiResponse.ts` | `parseApiResponse(schema, data, message?)` valida respuestas HTTP con Zod y genera un error legible para TanStack Query si el contrato es inválido. |
| `src/components/common/data-table/page-response.schema.ts` | `pageResponseSchema(itemSchema)` valida el contenido y la información de paginación del backend. |
| `src/routes/RouteError.tsx` | Muestra una alternativa recuperable cuando ocurre una excepción inesperada durante el renderizado de una ruta. |

## Configuración inicial

- Propietario con contraseña temporal: cambio obligatorio → nuevo inicio de sesión → código impreso → confirmar que lo guardó → sistema.
- Propietario que ya cambió su contraseña pero no tiene código: código impreso → confirmación → sistema.
- Cuenta normal con contraseña temporal: cambio obligatorio → nuevo inicio de sesión → sistema. No se exige código de recuperación.
- Una recarga no conserva el código visible: se solicita la contraseña actual y, si corresponde, el segundo factor para generar otro.
- Confirmar el código invalida únicamente la consulta `usuario-actual`; el acceso se habilita al recibir el estado confirmado del backend.

El frontend depende de `requiereCambioContrasena`, `esPropietario` y `codigoRecuperacionActivo` de `/auth/me`. La autorización continúa en el backend. Las cuentas nuevas deben marcarse con cambio obligatorio; la migración V12 del backend lo hace para el propietario que todavía no inició sesión.
