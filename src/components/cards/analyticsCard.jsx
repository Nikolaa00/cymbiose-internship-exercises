import styled from "styled-components";
import noteIcon from "../../assets/images/icons/menu/pink icons/white-notepad-text.svg";

const Card = styled.div`
  display: flex;
  align-items: center;
  gap: 25px;
  background: #ffffffff;
  border: 2px solid #f5f5f5;
  border-radius: 12px;
  padding: 16px 20px;
  height: 120px;
  width: 320px;

  font-family: "Poppins", sans-serif;

`;

const IconWrapper = styled.div`
  background: #DFBDFC;
  padding: 15px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 28px;
    height: 28px;
  }
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
`;

const Title = styled.span`
  color: #99999B;
  font-size: 20px;
  font-weight: 500;
`;

const Number = styled.span`
  color: #99999B;
  font-size: 25px;
  font-weight: 600;
`;

const AnalyticsCard = ({title,number}) => {
  return (
    <Card>
      <IconWrapper>
        <img src={noteIcon} alt="Notes Icon" />
      </IconWrapper>
      <Content>
        <Title>{title}</Title>
        <Number>{number}</Number>
      </Content>
    </Card>
  );
};

export default AnalyticsCard;
