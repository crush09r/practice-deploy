const API_URL = import.meta.env.VITE_API_URL;
if (!API_URL) {
  throw new Error(
    "Missing VITE_API_URL: check client/.env, then restart npm rundev.",
  );
}

async function request(path, method = "GET", body) {
  try {
    const res = await fetch(API_URL + path, {
      method,
      headers: body ? { "Content-Type": "application/json" } : {},
      body: body ? JSON.stringify(body) : undefined,
    });
    const data = res.status === 204 ? null : await res.json(); // 204 = done, nobody;
    if (!res.ok) {
      return {
        data: null,
        error: data?.error?.message || data?.message || `Error ${res.status}`,
      };
    }
    return { data, error: null };
  } catch {
    return { data: null, error: "Cannot reach the API. Is api running?" };
  }
}
export function getPeople() {
  return request("/api/people");
}
export function addPerson(person) {
  return request("/api/people", "POST", person);
}
export function updatePerson(id, person) {
  return request(`/api/people/${id}`, "PUT", person);
}
export function deletePerson(id) {
  return request(`/api/people/${id}`, "DELETE");
}
