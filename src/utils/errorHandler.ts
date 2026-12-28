function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isReadableMessage(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim() !== "" &&
    !/request failed|failed to fetch|network error|^(forbidden|unauthorized|bad request)$/i.test(
      value,
    )
  );
}

export function isAccessDeniedError(error: unknown): boolean {
  const errorData = isRecord(error) ? error : {};
  const response = isRecord(errorData.response) ? errorData.response : {};
  const data = isRecord(response.data)
    ? response.data
    : isRecord(errorData.data)
      ? errorData.data
      : {};

  return data.code === "ACCESS_DENIED";
}

export function getFriendlyErrorMessage(error: unknown): string {
  const errorData = isRecord(error) ? error : {};
  const response = isRecord(errorData.response) ? errorData.response : {};
  const data = isRecord(response.data)
    ? response.data
    : isRecord(errorData.data)
      ? errorData.data
      : {};
  const estado =
    typeof response.status === "number"
      ? response.status
      : typeof errorData.status === "number"
        ? errorData.status
        : undefined;

  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    return "No tienes conexión a internet. Revisa tu red.";
  }

  if (estado !== undefined && estado >= 500) {
    return "Error interno del servidor. Inténtalo de nuevo más tarde.";
  }

  if (isReadableMessage(data.message)) return data.message;

  if (isRecord(data.messages)) {
    const messages = Object.values(data.messages).filter(isReadableMessage);
    if (messages.length) return messages.join("\n");
  }

  if (estado === 403) {
    return "La solicitud fue rechazada por seguridad o por falta de permisos. Actualiza la página e inténtalo de nuevo.";
  }

  if (estado === 401) {
    return "Tu sesión no es válida o ha expirado. Inicia sesión de nuevo.";
  }

  if (isReadableMessage(errorData.message)) return errorData.message;
  return "Ocurrió un error inesperado. Inténtalo de nuevo.";
}
