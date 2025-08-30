import styled from "styled-components";
import playCircleIcon from "../../assets/images/icons/play-circle-fill.svg";

const QuickActionCardsWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
  background: #F9F6FF;
  border-radius: 12px;
  padding: 16px 20px;
  height: 120px;
  width: 500px;

  font-family: "Poppins", sans-serif;
`;
const QuickActionIcon = styled.img`
  width: 56px;
  height: 56px;
`;
const QuickActionTitleAndDescriptionContainer = styled.div`
  display: flex;
  flex-direction: column;
`;
const QuickActionTitle = styled.h2`
  color: #292931;
  font-size: 20px;
  font-weight: 600;
`;
const QuickActionDescription = styled.p`
color: #292931;
  font-size: 18px;
  font-weight: 400;`;

const QuickActionCard = () => {
  return (
    <>
      <QuickActionCardsWrapper>
        <QuickActionIcon src={playCircleIcon} />
        <QuickActionTitleAndDescriptionContainer>
          <QuickActionTitle>Start session</QuickActionTitle>
          <QuickActionDescription>
            Start a new audio or video session
          </QuickActionDescription>
        </QuickActionTitleAndDescriptionContainer>
      </QuickActionCardsWrapper>
    </>
  );
};
export default QuickActionCard;
