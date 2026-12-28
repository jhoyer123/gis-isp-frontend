import axios from "axios";

export const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true,
});

type CsrfResponse = {
  token: string;
  headerName: string;
};

let csrfTokenRequest: Promise<CsrfResponse> | undefined;

const csrfRequiredMethods = new Set(["delete", "patch", "post", "put"]);

const getCsrfToken = async (): Promise<CsrfResponse> => {
  // Compartir solo la consulta en curso evita reutilizar un token de una sesión anterior.
  csrfTokenRequest ??= axiosClient
    .get<CsrfResponse>("/auth/csrf")
    .then(({ data }) => {
      if (!data || typeof data.token !== "string" || !data.token.trim()
        || typeof data.headerName !== "string" || !data.headerName.trim()) {
        throw new Error("No se pudo obtener la protección de seguridad. Actualiza la página e inténtalo de nuevo.");
      }
      return data;
    })
    .finally(() => {
      csrfTokenRequest = undefined;
    });

  return csrfTokenRequest;
};

axiosClient.interceptors.request.use(async (config) => {
  const method = config.method?.toLowerCase();
  const isCsrfRequest = config.url?.includes("/auth/csrf");

  if (!method || !csrfRequiredMethods.has(method) || isCsrfRequest) {
    return config;
  }

  const { headerName, token } = await getCsrfToken();
  config.headers.set(headerName, token);

  return config;
});
