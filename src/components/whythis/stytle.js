import styled from "styled-components";

const Section = styled.section`
  width: 100%;
  padding: 100px 0;
  background: #f8faff;

  @media (max-width: 900px) {
    padding: 80px 0;
  }

  @media (max-width: 600px) {
    padding: 60px 0;
  }
`;

const Container = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 30px;
  box-sizing: border-box;

  @media (max-width: 600px) {
    padding: 0 20px;
  }
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 50px;

  @media (max-width: 600px) {
    margin-bottom: 35px;
  }
`;

const Title = styled.h2`
  margin: 0;
  font-size: 48px;
  line-height: 1.2;
  font-weight: 700;
  color: #0f172a;

  @media (max-width: 900px) {
    font-size: 40px;
  }

  @media (max-width: 600px) {
    font-size: 32px;
  }
`;

const Highlight = styled.span`
  color: #2563eb;
`;

const Subtitle = styled.p`
  margin: 18px 0 22px;
  font-size: 18px;
  line-height: 1.6;
  color: #64748b;

  @media (max-width: 600px) {
    font-size: 15px;

    br {
      display: none;
    }
  }
`;

const Line = styled.div`
  width: 76px;
  height: 4px;
  margin: 0 auto;
  border-radius: 10px;
  background: #2563eb;
`;

const Cards = styled.div`
  width: 100%;

  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 28px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 18px;
  }
`;

const Card = styled.div`
  min-height: 420px;
  padding: 40px 30px;

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;

  box-shadow: 0 8px 25px rgba(15, 23, 42, 0.05);

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(37, 99, 235, 0.12);
    border-color: #bfdbfe;
  }

  @media (max-width: 900px) {
    min-height: 390px;
    padding: 35px 25px;
  }

  @media (max-width: 600px) {
    min-height: auto;
    padding: 30px 22px;
  }
`;

const IconWrapper = styled.div`
  width: 110px;
  height: 110px;

  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 28px;

  border-radius: 50%;
  background: #eff6ff;

  font-size: 48px;

  @media (max-width: 900px) {
    width: 90px;
    height: 90px;
    font-size: 40px;
  }

  @media (max-width: 600px) {
    width: 80px;
    height: 80px;
    font-size: 36px;
  }
`;

const CardTitle = styled.h3`
  margin: 0 0 16px;

  font-size: 23px;
  line-height: 1.3;
  font-weight: 700;

  color: #0f172a;

  @media (max-width: 900px) {
    font-size: 20px;
  }

  @media (max-width: 600px) {
    font-size: 19px;
  }
`;

const Description = styled.p`
  margin: 0;
  max-width: 310px;

  font-size: 16px;
  line-height: 1.7;

  color: #64748b;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const MoreButton = styled.button`
  margin-top: auto;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;

  padding: 12px 24px;

  border: none;
  border-radius: 30px;

  background: #eff6ff;
  color: #2563eb;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s ease;

  span {
    font-size: 22px;
    transition: 0.3s ease;
  }

  &:hover {
    background: #2563eb;
    color: white;

    span {
      transform: translateX(5px);
    }
  }

  @media (max-width: 600px) {
    margin-top: 25px;
    padding: 10px 20px;
  }
`;

const BottomBanner = styled.div`
  margin-top: 40px;
  padding: 28px 35px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  border: 1px solid #bfdbfe;
  border-radius: 18px;

  background: linear-gradient(100deg, #eff6ff, #ffffff);

  box-sizing: border-box;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;

    margin-top: 25px;
    padding: 25px 20px;
  }
`;

const BannerContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const BannerTitle = styled.h3`
  margin: 0;
  font-size: 20px;
  line-height: 1.4;
  color: #0f172a;

  @media (max-width: 600px) {
    font-size: 17px;
  }
`;

const BannerText = styled.p`
  margin: 0;
  font-size: 15px;
  line-height: 1.5;
  color: #64748b;

  @media (max-width: 600px) {
    font-size: 14px;
  }
`;

const BannerButton = styled.button`
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
    margin-left: 40px;
  padding: 14px 24px;

  border: none;
  border-radius: 10px;

  background: #2563eb;
  color: white;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s ease;

  &:hover {
    background: #1d4ed8;
    transform: translateY(-2px);
  }

  @media (max-width: 600px) {
    width: 100%;
    padding: 13px 20px;
    margin-left: 0;
  }
`;

export {
  Section,
  Container,
  Header,
  Title,
  Highlight,
  Subtitle,
  Line,
  Cards,
  Card,
  IconWrapper,
  CardTitle,
  Description,
  MoreButton,
  BottomBanner,
  BannerContent,
  BannerTitle,
  BannerText,
  BannerButton
};