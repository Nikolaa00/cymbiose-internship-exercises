import React, { useState, useRef, useEffect } from "react";
import styled from "styled-components";
import { Dropdown } from "react-bootstrap";
import searchIcon from "../assets/images/icons/search.svg";
import chevronIcon from "../assets/images/icons/chevron-down.svg";

// Styled components
const Container = styled.div`
  display: inline-flex;
  justify-content: flex-start;
  align-items: center;
  gap: 25px;
`;

const StyledDropdown = styled(Dropdown)`
  .dropdown-toggle {
    display: inline-flex;
    padding: 12px 16px;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 500px;
    height: 50px;
    border-radius: 8px;
    border: 1px solid #ccc !important;
    background: #fff;
    color: #6c757d !important;
    font-family: "Poppins", sans-serif;
    font-size: 16px;
    font-weight: 400;

    &:focus,
    &:active,
    &.focus,
    &.active {
      color: #6c757d !important;
      background-color: #fff !important;
      box-shadow: none !important;
    }
  }

  .dropdown-toggle::after {
    display: none !important;
  }

  .dropdown-menu {
    min-width: 100%;
    border-radius: 8px;
    padding: 4px 0;
    border: 1px solid #dee2e6;
  }

  .dropdown-item {
    color: #6c757d !important;
    font-size: 16px;
    font-family: "Poppins", sans-serif;
    font-weight: 400;
    padding: 8px 16px;

    &:hover,
    &:active,
    &.active,
    &:focus {
      background-color: #fff !important;
      color: #6c757d !important;
      box-shadow: none !important;
    }

    &:hover {
      background-color: #cacacaff !important;
      color: #fff !important;
      box-shadow: none !important;
    }
  }
`;

const ChevronIcon = styled.img`
  width: 16px;
  height: 16px;
  transform: ${({ $isOpen }) => ($isOpen ? "rotate(180deg)" : "rotate(0deg)")};
`;

const SearchWrapper = styled.div`
  display: flex;
  align-items: center;
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 12px 16px;
  background: #fff;
  width: 500px;
  height: 50px;
`;

const SearchInput = styled.input`
  border: none;
  outline: none;
  margin-left: 12px;
  font-size: 16px;
  font-family: "Poppins", sans-serif;
  font-weight: 400;

  color: #495057;
  background: transparent;
`;

const SearchIcon = styled.img`
  width: 18px;
  height: 18px;
`;

const FilterText = styled.div`
  text-align: left;
`;

function FilterAndSearch({ onFilterChange, onSearchChange }) {
  const [selectedFilter, setSelectedFilter] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const searchRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        inputRef.current?.blur();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDropdownToggle = (isOpen) => setDropdownOpen(isOpen);

  const handleDropdownSelect = (eventKey) => {
    const filterOptions = {
      today: "Today",
      thisWeek: "This Week",
      thisMonth: "This Month",
      last7: "Last 7 Days",
      last30: "Last 30 Days",
      thisYear: "This Year",
      all: "All Time",
    };

    setSelectedFilter(filterOptions[eventKey] || "");
    onFilterChange?.(eventKey);
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchValue(value);
    onSearchChange?.(value);
  };

  return (
    <Container>
      {/* Filter Dropdown */}
      <StyledDropdown
        onSelect={handleDropdownSelect}
        onToggle={handleDropdownToggle}
      >
        <Dropdown.Toggle variant="outline-secondary" id="dropdown-basic">
          <FilterText>{selectedFilter || "Select date range"}</FilterText>
          <ChevronIcon src={chevronIcon} alt="Chevron" $isOpen={dropdownOpen} />
        </Dropdown.Toggle>

        <Dropdown.Menu>
          <Dropdown.Item eventKey="today">Today</Dropdown.Item>
          <Dropdown.Item eventKey="thisWeek">This Week</Dropdown.Item>
          <Dropdown.Item eventKey="thisMonth">This Month</Dropdown.Item>
          <Dropdown.Item eventKey="thisYear">This Year</Dropdown.Item>
          <Dropdown.Item eventKey="all">All Time</Dropdown.Item>
        </Dropdown.Menu>
      </StyledDropdown>

      {/* Search Box */}
      <SearchWrapper ref={searchRef}>
        <SearchIcon src={searchIcon} alt="Search" />
        <SearchInput
          ref={inputRef}
          type="text"
          placeholder="Search by client name"
          value={searchValue}
          onChange={handleSearchChange}
        />
      </SearchWrapper>
    </Container>
  );
}

export default FilterAndSearch;
