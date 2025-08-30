import styled from "styled-components";

const QuickDemoCardsWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 40px;
  background: #ffffff;
  border-radius: 12px;
  border: 2px solid #F5F5F5;
  padding: 70px 52px;
  width: 500px;

  font-family: "Poppins", sans-serif;
  color: #939297;
`;

const QuickDemoTitle = styled.h1`
  font-size: 24px;
  font-weight: 600;
`;
const QuickDemoParagraf = styled.p`
  font-size: 20px;
  font-weight: 400;
`;
const QuickDemoButton = styled.button`
  background: #caa6fe;
  padding: 18px 155px;
  font-size: 18px;
  color: #FFF6FF;
  border: none;
  border-radius: 10px;
  font-weight: 500;
`;
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 15px;`;
const QuickActionCard = () => {
  return (
    <>
      <QuickDemoCardsWrapper>
        <Wrapper>
        <QuickDemoTitle>Welcome to Cymbiose AI!</QuickDemoTitle>
        <QuickDemoParagraf>
          Glad you've decided to start using Cymbiose AI today!
        </QuickDemoParagraf>
        <QuickDemoParagraf>
          Streamline your documentation and generate culturally informed
          insights and SOAP notes.
        </QuickDemoParagraf>
        </Wrapper>
        <QuickDemoButton>Start tour</QuickDemoButton>
      </QuickDemoCardsWrapper>
    </>
  );
};
export default QuickActionCard;
