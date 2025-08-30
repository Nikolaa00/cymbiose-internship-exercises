import React from "react";
import styled from "styled-components";
import RecentAlertsCards from "../cards/recentAlertsCards";
import QuickActionCard from "../cards/quickActionsCard";
import QuickDemoCard from "../cards/quickDemoCard";
import AnalyticsCard from "../cards/analyticsCard";
import SessionCard from "../cards/sessionCard";

import data from "../../assets/data/sessionsData";

const Container = styled.div`
  display: inline-flex;
  gap: 45px;
  margin: 70px 45px;
`;
const Label = styled.h1`
  font-family: "Poppins", sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #636977;
`;
const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 50px;
`;
const RightColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 50px;
`;
const Wrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr); 
  gap: 18px;
`;

const Wrapper2 = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

export default function Dashboard() {
  return (
    <>
      <Container>
        <LeftColumn>
          <Wrapper2>
            <Label>QUICK ACTIONS</Label>
            <QuickActionCard />
          </Wrapper2>
          <Wrapper2>
            <Label>QUICK DEMO (COMING SOON)</Label>
            <QuickDemoCard />
          </Wrapper2>
          <Wrapper2>
            <Label>RECENT ALERTS(COMING SOON)</Label>
            <RecentAlertsCards />
          </Wrapper2>
        </LeftColumn>
        <RightColumn>
          <Wrapper2>
            <Label>ANALYTICS (COMING SOON)</Label>
            <Wrapper>
              <AnalyticsCard title={"Notes generated"} number={"1,247"} />
              <AnalyticsCard title={"Time saved"} number={"12.5 hrs"} />
              <AnalyticsCard title={"Clinical Hourse"} number={"2,847"} />
            </Wrapper>
          </Wrapper2>
          <Wrapper2>
            <Label>RECENT SESSIONS</Label>
            <Wrapper>
              {data.map((session, index) => {
                if (index < 6) {
                  return (
                    <SessionCard
                      key={session.id}
                      clientName={session.clientName}
                      date={session.date}
                      time={session.time}
                      widthOfCardContainer={300}
                      heightOfCardContainer={150}
                    />
                  );
                }
                return null; // nothing for the rest
              })}
            </Wrapper>
          </Wrapper2>
        </RightColumn>
      </Container>
    </>
  );
}
