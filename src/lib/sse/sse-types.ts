/**
 * Catalogue de tous les types d'événements SSE émis par le serveur.
 *
 * Pour ajouter un nouvel événement :
 *  1. Ajouter la clé ici dans SSEEventPayloads
 *  2. Le type sera automatiquement inféré dans le hook useSSE et dans sseStore
 */
export type SSEEventPayloads = {
  ping: Record<string, never>;
  "user.disabled": { userId: number };
  "user.deleted": { userId: number };
};

export type SSEEventType = keyof SSEEventPayloads;

export type SSEEvent<T extends SSEEventType = SSEEventType> = {
  type: T;
  payload: SSEEventPayloads[T];
};

export type SSEHandlerMap = {
  [K in SSEEventType]?: (payload: SSEEventPayloads[K]) => void;
};
