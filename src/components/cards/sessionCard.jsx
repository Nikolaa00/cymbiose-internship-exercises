import styled from "styled-components";
import arrowIcon from "../../assets/images/icons/square-arrow-out-up-right.svg";

// Styled Components
const CardContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  border: 2px solid #f5f5f5;
  border-radius: 12px;
  width: ${({ $width }) =>
    typeof $width === "number" ? `${$width}px` : $width || "300px"};
  height: ${({ $height }) =>
    typeof $height === "number" ? `${$height}px` : $height || "150px"};
  background-color: #ffffff;
  font-family: "Poppins", sans-serif;
 
`;

const Top = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const ClientName = styled.h2`
  font-size: 26px;
  font-weight: 600;
  color: #222;
`;

const Icon = styled.img`
  width: 25px;
  height: 25px;
`;

const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const SessionDate = styled.h1`
  font-size: 18px;
  font-weight: 400;
  color: #555;
`;

const SessionType = styled.button`
  font-size: 16px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 12px;
  border: 2px solid #ddb82d;
  background-color: #ffffff;
  color: #ddb82d;
  width: 120px;
`;

// Reusable Card Component
const SessionCard = ({
  clientName,
  date,
  time,
  widthOfCardContainer,
  heightOfCardContainer,
}) => {
  return (
    <CardContainer
      $width={widthOfCardContainer}
      $height={heightOfCardContainer}
    >
      <Top>
        <ClientName>{clientName}</ClientName>
        <Icon src={arrowIcon} alt="arrow icon" />
      </Top>
      <Bottom>
        <SessionDate>
          {date} - {time}
        </SessionDate>
        <SessionType>Not signed</SessionType>
      </Bottom>
    </CardContainer>
  );
};

export default SessionCard;
