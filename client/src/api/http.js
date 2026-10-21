// Wrapper de fetch para hablar con la API del server.
// Envía y recibe JSON, incluye la cookie de sesión y lanza un error si la respuesta no es OK.
export class ApiError extends Error {
    constructor(message, status, { unavailable = false } = {}) {
        super(message);
        this.status = status;
        // true cuando el server (o su base de datos) no responde: no es un error de los datos enviados
        this.unavailable = unavailable;
    }
}

export const http = async (path, { method = 'GET', body } = {}) => {
    let response;
    try {
        response = await fetch(path, {
            method,
            credentials: 'include',
            headers: {
                Accept: 'application/json',
                ...(body !== undefined && { 'Content-Type': 'application/json' }),
            },
            body: body !== undefined ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw new ApiError('No se pudo conectar con el servidor.', 0, { unavailable: true });
    }

    const data = await response.json().catch(() => null);
    if (!response.ok) {
        // 503: el server no tiene base de datos. 5xx sin JSON: el proxy de Vite no encontró el server.
        const unavailable = response.status === 503 || (response.status >= 500 && data === null);
        throw new ApiError(data?.message ?? `Error ${response.status}`, response.status, { unavailable });
    }
    return data;
};
