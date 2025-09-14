import { useState } from "react";

export default function usePagination(initial = { page: 1, perPage: 10 }) {
  const [page, setPage] = useState(initial.page);
  const [perPage, setPerPage] = useState(initial.perPage);

  const next = () => setPage((p) => p + 1);
  const prev = () => setPage((p) => Math.max(1, p - 1));
  const jump = (p) => setPage(Math.max(1, p));

  return { page, perPage, setPerPage, setPage: jump, next, prev, offset: (page - 1) * perPage };
}
