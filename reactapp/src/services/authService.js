export function login(email, password) {
  // Mock: resolves to a user + token
  return new Promise((res) => {
    setTimeout(() => res({ token: "mock-token", user: { email, name: "Demo User" } }), 600);
  });
}

export function logout() {
  return Promise.resolve(true);
}
