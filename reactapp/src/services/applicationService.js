export function getApplications({ page = 1, perPage = 10, filters = {} } = {}) {
  const total = 23;
  const items = new Array(perPage).fill(0).map((_, i) => {
    const id = (page - 1) * perPage + i + 1;
    return {
      id,
      role: ["Frontend Engineer", "Backend Engineer", "QA"][id % 3],
      company: ["Acme", "Nova", "Bluewave"][id % 3],
      status: ["Applied", "Interview", "Offered", "Rejected"][id % 4],
      updated: new Date().toISOString(),
    };
  });
  return Promise.resolve({ items, total });
}

export function createApplication(payload) {
  return Promise.resolve({ id: Math.floor(Math.random() * 10000), ...payload });
}
