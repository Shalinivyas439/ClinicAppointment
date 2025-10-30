type Method = "get" | "post" | "put" | "delete";
const BASE_URL = "https://localhost:7099/api/";

export function get<TResult>(api: string) {
  return request<TResult>("get", api);
}

export function post<TResult>(api: string, body: unknown) {
  return request<TResult>("post", api, body);
}

// export function put<TResult>(api: string, body: unknown) {
//   return request<TResult>("put", api, body);
// }

// export function del<TResult>(api: string) {
//   return request<TResult>("delete", api);
// }

async function request<TResult>(method: Method, api: string, body?: unknown) {
   
  const response = await fetch(`${BASE_URL}${api}`, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      "Content-type": "application/json",
    },
  });

  return (await response.json()) as TResult;
}
