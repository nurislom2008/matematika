import styled from "styled-components";

const Section = styled.section`
  position: relative;

  width: 100%;
  padding: 100px 0;

  background-color: #f8faff;

  overflow: hidden;

  &::before {
    content: "∑   π   √   x²   ∞   ÷   +   −   =   ∫";

    position: absolute;

    top: 40px;
    left: 0;

    width: 100%;

    font-size: 70px;
    font-weight: 700;

    letter-spacing: 45px;
    line-height: 2;

    color: #2563eb;

    opacity: 0.035;

    transform: rotate(-8deg);

    pointer-events: none;
  }

  &::after {
    content: "△   ○   □   π   ∑   x   y   ²   √";

    position: absolute;

    bottom: 20px;
    right: -100px;

    font-size: 60px;
    font-weight: 700;

    letter-spacing: 35px;

    color: #7c3aed;

    opacity: 0.035;

    transform: rotate(8deg);

    pointer-events: none;
  }

  @media (max-width: 600px) {
    padding: 60px 0;

    &::before {
      font-size: 45px;
      letter-spacing: 25px;
    }

    &::after {
      font-size: 40px;
      letter-spacing: 20px;
    }
  }
`;

const Container = styled.div`
  position: relative;
  z-index: 1;

  width: 100%;
  max-width: 1250px;

  margin: 0 auto;
  padding: 0 30px;

  box-sizing: border-box;

  @media (max-width: 600px) {
    padding: 0 20px;
  }
`;

/* =========================
   HEADER
========================= */

const Header = styled.div`
  text-align: center;

  margin-bottom: 55px;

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

  @media (max-width: 400px) {
    font-size: 28px;
  }
`;

const Highlight = styled.span`
  color: #2563eb;
`;

const Subtitle = styled.p`
  margin: 18px 0 20px;

  font-size: 18px;
  line-height: 1.5;

  color: #64748b;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`;

const Line = styled.div`
  width: 70px;
  height: 4px;

  margin: 0 auto;

  border-radius: 10px;

  background: #2563eb;
`;

/* =========================
   STEPS
========================= */

const Steps = styled.div`
  width: 100%;

  display: grid;
  grid-template-columns: repeat(3, 1fr);

  gap: 80px;

  position: relative;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);

    gap: 25px;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;

    gap: 25px;
  }

  .step-wrapper {
    position: relative;

    width: 100%;
  }

  /* Tabletda arrowni yashiramiz */
  @media (max-width: 900px) {
    .step-wrapper:nth-child(2) .arrow {
      display: none;
    }
  }

  /* Mobile */
  @media (max-width: 600px) {
    .step-wrapper {
      width: 100%;
    }
  }
`;

/* =========================
   CARD
========================= */

const StepCard = styled.div`
  position: relative;

  width: 100%;
  min-height: 450px;

  padding: 28px 30px 35px;

  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;

  background: #ffffff;

  border: 1px solid #e5eaf3;

  border-radius: 22px;

  box-shadow: 0 10px 35px rgba(15, 23, 42, 0.06);

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-8px);

    box-shadow: 0 20px 45px rgba(37, 99, 235, 0.12);

    border-color: #bfdbfe;
  }

  .bottom-line {
    width: 35px;
    height: 4px;

    margin-top: auto;

    border-radius: 10px;

    background: #2563eb;
  }

  @media (max-width: 900px) {
    min-height: 400px;

    padding: 25px 22px 30px;
  }

  @media (max-width: 600px) {
    min-height: auto;

    padding: 25px 22px 30px;
  }
`;

/* =========================
   NUMBER
========================= */

const Number = styled.div`
  position: absolute;

  top: 25px;
  left: 25px;

  width: 60px;
  height: 60px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: #2563eb;

  color: white;

  font-size: 18px;
  font-weight: 700;

  @media (max-width: 600px) {
    width: 50px;
    height: 50px;

    top: 20px;
    left: 20px;

    font-size: 16px;
  }
`;

/* =========================
   ICON
========================= */

const IconWrapper = styled.div`
  width: 150px;
  height: 150px;

  margin: 45px 0 28px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: #eff6ff;

  font-size: 65px;

  box-sizing: border-box;

  @media (max-width: 900px) {
    width: 120px;
    height: 120px;

    font-size: 52px;

    margin-top: 40px;
  }

  @media (max-width: 600px) {
    width: 105px;
    height: 105px;

    font-size: 45px;

    margin-top: 35px;
    margin-bottom: 22px;
  }
`;

/* =========================
   TEXT
========================= */

const StepTitle = styled.h3`
  margin: 0 0 15px;

  font-size: 22px;
  line-height: 1.3;

  color: #0f172a;

  font-weight: 700;

  @media (max-width: 900px) {
    font-size: 20px;
  }

  @media (max-width: 600px) {
    font-size: 19px;
  }
`;

const Description = styled.p`
  max-width: 320px;

  margin: 0;

  font-size: 15px;
  line-height: 1.8;

  color: #64748b;

  @media (max-width: 600px) {
    font-size: 14px;

    line-height: 1.7;
  }
`;

/* =========================
   ARROW
========================= */

const Arrow = styled.div`
  position: absolute;

  top: 50%;
  right: -58px;

  transform: translateY(-50%);

  width: 50px;
  height: 50px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  background: white;

  color: #2563eb;

  font-size: 30px;

  box-shadow: 0 5px 20px rgba(15, 23, 42, 0.08);

  z-index: 5;

  @media (max-width: 900px) {
    display: none;
  }
`;

/* =========================
   BOTTOM BANNER
========================= */

const BottomBanner = styled.div`
  width: 100%;

  margin-top: 45px;

  padding: 28px 35px;

  box-sizing: border-box;

  display: flex;
  align-items: center;
  gap: 25px;

  border: 1px solid #bfdbfe;

  border-radius: 20px;

  background: linear-gradient(
    100deg,
    #eff6ff,
    #ffffff
  );

  @media (max-width: 900px) {
    padding: 25px;
  }

  @media (max-width: 600px) {
    margin-top: 25px;

    padding: 25px 20px;

    flex-direction: column;

    align-items: flex-start;

    gap: 18px;
  }
`;

/* =========================
   BANNER ICON
========================= */

const BannerIcon = styled.div`
  width: 80px;
  height: 80px;

  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 15px;

  background: #dbeafe;

  font-size: 40px;

  @media (max-width: 600px) {
    width: 65px;
    height: 65px;

    font-size: 32px;
  }
`;

/* =========================
   BANNER CONTENT
========================= */

const BannerContent = styled.div`
  flex: 1;

  display: flex;
  flex-direction: column;

  gap: 7px;
`;

const BannerTitle = styled.h3`
  margin: 0;

  font-size: 20px;
  line-height: 1.4;

  color: #0f172a;

  @media (max-width: 600px) {
    font-size: 18px;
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

/* =========================
   BUTTON
========================= */

const BannerButton = styled.button`
  flex-shrink: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  gap: 12px;

  padding: 15px 25px;

  border: none;
  border-radius: 10px;

  background: #2563eb;

  color: white;

  font-size: 15px;
  font-weight: 600;

  cursor: pointer;

  transition: 0.3s ease;

  span {
    font-size: 20px;

    transition: 0.3s ease;
  }

  &:hover {
    background: #1d4ed8;

    transform: translateY(-2px);

    span {
      transform: translateX(5px);
    }
  }

  @media (max-width: 600px) {
    width: 100%;

    padding: 13px 20px;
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
  Steps,
  StepCard,
  Number,
  IconWrapper,
  StepTitle,
  Description,
  Arrow,
  BottomBanner,
  BannerIcon,
  BannerContent,
  BannerTitle,
  BannerText,
  BannerButton,
};