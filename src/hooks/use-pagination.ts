"use client";

import { IPaginationData } from "@/types/shared.types";
import React from "react";

const usePagination = <Data,>(data: Data[], rowsPerPage: number): IPaginationData<Data> => {
  const [currentPage, setCurrentPage] = React.useState(1);

  const totalRows = data.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / rowsPerPage));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * rowsPerPage;
  const endIndex = Math.min(startIndex + rowsPerPage, totalRows);
  const paginatedData = data.slice(startIndex, endIndex);

  const handlePrev = () => setCurrentPage((page) => Math.max(page - 1, 1));
  const handleNext = () => setCurrentPage((page) => Math.min(page + 1, totalPages));

  return {
    currentPage: safeCurrentPage,
    setCurrentPage,
    endIndex,
    startIndex,
    handleNext,
    handlePrev,
    totalPages,
    totalRows,
    paginatedData,
  };
};

export default usePagination;
