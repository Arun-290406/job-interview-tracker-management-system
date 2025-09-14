export function scheduleInterview(payload) {
  return new Promise((res) => setTimeout(() => res({ id: Date.now(), ...payload }), 400));
}

export function getUpcomingInterviews() {
  return Promise.resolve([
    { id: 1, role: "Frontend Engineer", company: "Acme", time: new Date().toISOString() },
  ]);
}
