import React, { useState, useMemo } from "react";
import FilterAndSearch from "../FilterAndSearch";
import PaginationNavigator from "../paginationNavigator";
import styled from "styled-components";
import sessionsData from "../../assets/data/sessionsData";
import SessionCard from "../cards/sessionCard";

// Styled Components
const Title = styled.h1`
  font-family: "Poppins", sans-serif;
  font-weight: 700;
  font-size: 28px;
  margin: 0;
`;
const Description = styled.p`
  font-family: "Poppins", sans-serif;
  font-weight: 400;
  font-size: 16px;
  margin: 0;
`;
const Container = styled.div`
  display: inline-flex;
  flex-direction: column;
  gap: 130px;
  padding: 70px 40px;
`;
const CardsContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 20px;
`;
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;
const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

function SessionPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

 const filteredData = useMemo(() => {
  let data = sessionsData;
  const today = new Date();

  if (filter === "today") {
    data = data.filter(
      (session) =>
        new Date(session.date).toDateString() === today.toDateString()
    );
  }

  if (filter === "thisWeek") {
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6); // Saturday

    data = data.filter((session) => {
      const d = new Date(session.date);
      return d >= startOfWeek && d <= endOfWeek;
    });
  }

  if (filter === "thisMonth") {
    data = data.filter((session) => {
      const d = new Date(session.date);
      return (
        d.getMonth() === today.getMonth() &&
        d.getFullYear() === today.getFullYear()
      );
    });
  }

  if (filter === "thisYear") {
    data = data.filter(
      (session) => new Date(session.date).getFullYear() === today.getFullYear()
    );
  }

  if (search) {
    data = data.filter((session) =>
      session.clientName.toLowerCase().includes(search.toLowerCase())
    );
  }

  return data;
}, [filter, search]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Container>
      <Content>
        <Wrapper>
          <Title>Sessions</Title>
          <Description>Manage and track your sessions</Description>
        </Wrapper>

        <FilterAndSearch
          onFilterChange={(val) => {
            setFilter(val);
            setCurrentPage(1);
          }}
          onSearchChange={(val) => {
            setSearch(val);
            setCurrentPage(1);
          }}
        />

        <CardsContainer>
          {paginatedData.length > 0 ? (
            paginatedData.map((session) => (
              <SessionCard
                key={session.id}
                clientName={session.clientName}
                date={session.date}
                time={session.time}
                widthOfCardContainer={500}
                heightOfCardContainer={160}
              />
            ))
          ) : (
            <p>No sessions found</p>
          )}
        </CardsContainer>
      </Content>

      {totalPages > 1 && (
        <PaginationNavigator
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}
    </Container>
  );
}

export default SessionPage;
