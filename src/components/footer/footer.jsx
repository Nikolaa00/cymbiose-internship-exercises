import styled from "styled-components";
import logo from "../../assets/images/logo/cymbiose_logo.png";

import linkedinIcon from "../../assets/images/icons/social_media/linkedin.svg";
import instagramIcon from "../../assets/images/icons/social_media/instagram.svg";
import mailIcon from "../../assets/images/icons/social_media/mail.svg";
import youtubeIcon from "../../assets/images/icons/social_media/youtube.svg";

const FooterContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 60px 45px;
  border-top: 2px solid #f5f5f5;
  background-color: #ffffff;
`;

const LeftSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 30px;
  width: 370px;
`;

const RighSide = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 50px;
`;

const Logo = styled.img`
  width: 30px;
`;

const LogoLabel = styled.h1`
  font-family: "Poppins", sans-serif;
  color: #2d2d2d;
  text-align: center;
  font-size: 28px;
  font-style: normal;
  font-weight: 600;
  letter-spacing: 1px;
`;

const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Description = styled.p`
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  font-weight: 400;
`;

const Icon = styled.img`
  width: 30px;
`;

const IconsContainer = styled.div`
  display: flex;
  gap: 45px;
`;

const MenuContainer = styled.div`
  display: flex;
  gap: 45px;
`;

const MenuItem = styled.h1`
  font-family: "Poppins", sans-serif;
  font-size: 16px;
  font-weight: 600;
`;

function Footer() {
  return (
    <FooterContainer>
      <LeftSide>
        <LogoContainer>
          <Logo src={logo} alt="Cymbiose Logo" />
          <LogoLabel>CYMBIOSE</LogoLabel>
        </LogoContainer>
        <Description>
          Fully redefining the relationship between therapists and technology.
        </Description>
      </LeftSide>
      <RighSide>
        <IconsContainer>
          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon src={instagramIcon} alt="Instagram" />
          </a>
          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon src={linkedinIcon} alt="LinkedIn" />
          </a>
          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon src={youtubeIcon} alt="YouTube" />
          </a>
          <a
            href="mailto:Brandi@cymbiose.ai"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon src={mailIcon} alt="Email" />
          </a>
        </IconsContainer>
        <MenuContainer>
          <MenuItem>Our story</MenuItem>
          <MenuItem>Blog</MenuItem>
          <MenuItem>Help Center</MenuItem>
          <MenuItem>Terms of Service</MenuItem>
          <MenuItem>Privacy Policy</MenuItem>
          <MenuItem>BAA</MenuItem>
        </MenuContainer>
      </RighSide>
    </FooterContainer>
  );
}

export default Footer;
