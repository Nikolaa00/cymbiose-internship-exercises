
import styled from "styled-components";
import logo from "../assets/images/logo/cymbiose_logo.png";
const Container = styled.div`
display: flex;
justify-content: space-between;
border-bottom: 2px solid  #F5F5F5;
background-color: #FFFFFF;
padding: 20px 45px;
`;
const LogoWrapper = styled.div`
display: flex;
align-items: center;
justify-content: space-between;
gap: 10px;
`;

const Logo = styled.img`
width: 30px;
`;

const LogoTitle = styled.h1`
font-family: 'Poppins', sans-serif;
color: #2D2D2D;
text-align: center;
font-size: 28px;
font-style: normal;
font-weight: 600;
letter-spacing: 1px;
`;

const LogOutButton = styled.button`
width: 110px;
height: 42px;
background: #E0061F;
color: #FFE7E6;
border: none;
border-radius: 9px;

font-family: 'Poppins', sans-serif;

text-align: center;
font-size: 16px;
font-style: normal;
font-weight: 400;
letter-spacing: 1px;`;

  const Header = () => {
  return (<>
  <Container>
    <LogoWrapper>
    <Logo src={logo} alt="Cymbiose Logo" />
    <LogoTitle>CYMBIOSE</LogoTitle>
    </LogoWrapper>
    <LogOutButton>Log out</LogOutButton>
  </Container>
  </>);
};
export default Header;