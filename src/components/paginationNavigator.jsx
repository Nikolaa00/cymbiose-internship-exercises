import React from "react";
import styled from "styled-components";
import chevronLeft from "../assets/images/icons/chevron-left.svg";
import chevronRight from "../assets/images/icons/chevron-right.svg";
const PaginationContainer = styled.div`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

const PaginationButton = styled.button`
  min-width: 48px;
  height: 48px;
  padding: 0 12px;
  border-radius: 8px;
  border: 1px solid
    ${({ $isActive, $isDisabled }) =>
      $isDisabled ? "#e8e8e8" : $isActive ? "#8469B6" : "#e8e8e8"};
  background-color: ${({ $isActive, $isDisabled }) =>
    $isDisabled ? "#f9f9f9" : $isActive ? "#8469B6" : "#ffffff"};
  color: ${({ $isActive, $isDisabled }) =>
    $isDisabled ? "#c0c0c0" : $isActive ? "#ffffff" : "#8E8E8E"};
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  font-weight: 500;
  cursor: ${({ $isDisabled }) => ($isDisabled ? "default" : "pointer")};
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    ${({ $isDisabled, $isActive }) =>
      !$isDisabled &&
      !$isActive &&
      `
      background-color: #f5f5f5;
      border-color: #d0d0d0;
    `}
  }

  &:focus {
    outline: none;
  }
`;

const EllipsisButton = styled.div`
  min-width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #8e8e8e;
  font-size: 16px;
  font-weight: 500;
`;

const ArrowIcon = styled.img`
  width: 16px;
  height: 16px;
`;

const PaginationNavigator = ({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  maxVisiblePages = 6,
}) => {
  const handlePrevious = () => {
    if (currentPage > 1 && onPageChange) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages && onPageChange) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page) => {
    if (onPageChange && page !== currentPage) {
      onPageChange(page);
    }
  };

  const getPageNumbers = () => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages = [];
    const halfVisible = Math.floor(maxVisiblePages / 2);

    pages.push(1);

    let startPage, endPage;

    if (currentPage <= halfVisible + 1) {
      startPage = 2;
      endPage = maxVisiblePages - 1;
    } else if (currentPage >= totalPages - halfVisible) {
      startPage = totalPages - maxVisiblePages + 2;
      endPage = totalPages - 1;
    } else {
      startPage = currentPage - halfVisible + 1;
      endPage = currentPage + halfVisible - 1;
    }

    if (startPage > 2) {
      pages.push("...");
    }

    for (let i = startPage; i <= endPage; i++) {
      if (i > 1 && i < totalPages) {
        pages.push(i);
      }
    }

    if (endPage < totalPages - 1) {
      pages.push("...");
    }

    if (totalPages > 1) {
      pages.push(totalPages);
    }

    return pages;
  };

  const isPrevDisabled = currentPage <= 1;
  const isNextDisabled = currentPage >= totalPages;

  const shouldShowSimpleView = totalPages <= 3;

  if (shouldShowSimpleView) {
    return (
      <PaginationContainer>
        <PaginationButton
          $isDisabled={isPrevDisabled}
          onClick={handlePrevious}
          disabled={isPrevDisabled}
          aria-label="Previous page"
        >
          <ArrowIcon src={chevronLeft} alt="Previous" />
        </PaginationButton>

        <PaginationButton
          $isActive={true}
          aria-label={`Current page ${currentPage}`}
        >
          {currentPage}
        </PaginationButton>

        <PaginationButton
          $isDisabled={isNextDisabled}
          onClick={handleNext}
          disabled={isNextDisabled}
          aria-label="Next page"
        >
          <ArrowIcon src={chevronRight} alt="Next" />
        </PaginationButton>
      </PaginationContainer>
    );
  }

  return (
    <PaginationContainer>
      <PaginationButton
        $isDisabled={isPrevDisabled}
        onClick={handlePrevious}
        disabled={isPrevDisabled}
        aria-label="Previous page"
      >
        <ArrowIcon src={chevronLeft} alt="Previous" />
      </PaginationButton>

      {getPageNumbers().map((page, index) => {
        if (page === "...") {
          return <EllipsisButton key={`ellipsis-${index}`}>...</EllipsisButton>;
        }

        return (
          <PaginationButton
            key={page}
            $isActive={page === currentPage}
            onClick={() => handlePageClick(page)}
            aria-label={`Go to page ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
          >
            {page}
          </PaginationButton>
        );
      })}

      <PaginationButton
        $isDisabled={isNextDisabled}
        onClick={handleNext}
        disabled={isNextDisabled}
        aria-label="Next page"
      >
        <ArrowIcon src={chevronRight} alt="Next" />
      </PaginationButton>
    </PaginationContainer>
  );
};

export default PaginationNavigator;
