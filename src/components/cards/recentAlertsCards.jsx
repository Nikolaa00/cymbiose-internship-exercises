import styled from "styled-components";
import infoIcon from "../../assets/images/icons/info.svg";
import calendarIcon from "../../assets/images/icons/calendar.svg";

/*const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
`;*/
const InfoCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  background: #ffffff;
  border-top-left-radius: 12px;
  border-top-right-radius: 12px;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  border: 2px solid #f5f5f5;
  border-bottom: none;
  padding: 32px 28px;
  width: 500px;
  hight: 175px;
  font-family: "Poppins", sans-serif;
  color: #939297;
`;
const DeadlineCardContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  background: #ffffff;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
  border-bottom-left-radius:  12px;
  border-bottom-right-radius:  12px;
   border: 2px solid #f5f5f5;

  padding: 32px 28px;
  width: 500px;
  hight: 175px;
  font-family: "Poppins", sans-serif;
  color: #939297;
`;

const Title = styled.h1`
  font-size: 24px;
  font-weight: 600;
`;

const Description = styled.p`
  font-size: 18px;
  font-weight: 400;
`;

const InfoButton = styled.button`
  padding: 18px 45px;
  border: 2px solid #e7e5f2;
  background: transparent;
  border-radius: 12px;
  font-size: 15px;
  color: #e7e5f2;
  font-weight: 500;
  width: 190px;
`;

const Icon = styled.img`
  width: 25px;
  height: 25px;
`;
const WrapperForIconAndTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;
const RecentAlertsCards = () => {
  return (
    <>
      {/* <Wrapper> */}
        <InfoCardContainer>
          <WrapperForIconAndTitle>
            <Icon src={infoIcon} />
            <Title>Note Recording Expiring</Title>
          </WrapperForIconAndTitle>
          <Description>Session with the client expires in 2 hours</Description>

          <InfoButton>Generate</InfoButton>
        </InfoCardContainer>

        <DeadlineCardContainer>
          <WrapperForIconAndTitle>
            <Icon src={calendarIcon} />
            <Title>CE Sign-up Deadline</Title>
          </WrapperForIconAndTitle>
          <Description>Ethics Training deadline: Dec 15 2024</Description>
        </DeadlineCardContainer>
      /
    </>
  );
};
export default RecentAlertsCards;
