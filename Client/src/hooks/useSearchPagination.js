import { useMemo, useState } from "react";

const useSearchPagination = (items, pageSize) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredItems = useMemo(
    () =>
      items.filter((item) =>
        Object.values(item).some((value) =>
          String(value ?? "").toLowerCase().includes(normalizedSearch),
        ),
      ),
    [items, normalizedSearch],
  );

  const pageCount = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const page = Math.min(currentPage, pageCount);
  const pageItems = filteredItems.slice((page - 1) * pageSize, page * pageSize);

  const updateSearchQuery = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  return {
    searchQuery,
    updateSearchQuery,
    filteredItems,
    pageItems,
    page,
    pageCount,
    firstItem: filteredItems.length ? (page - 1) * pageSize + 1 : 0,
    lastItem: Math.min(page * pageSize, filteredItems.length),
    setPage: setCurrentPage,
  };
};

export default useSearchPagination;
