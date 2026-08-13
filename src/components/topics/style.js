import styled from "styled-components";

const Container = styled.div`
  width: 100%;
  max-width: 1200px;

  display: grid;
  grid-template-columns: repeat(3, 1fr);

  gap: 24px;

  margin: 0 auto;
  padding: 50px 30px;

  box-sizing: border-box;

  /* Planshet */
  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  /* Telefon */
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
    padding: 0 20px;
  }
`;

const TopicCard = styled.div`
  width: 100%;
  min-height: 320px;
  position: relative; 
  padding: 28px;

  box-sizing: border-box;
  background: mediumturquoise;
  border: 1px solid #e2e8f0;
  border-radius: 16px;

  cursor: pointer;

  transition: 0.3s ease;

  &:hover {
    transform: translateY(-6px);

    border-color: #2563eb;

    box-shadow: 0 12px 30px rgba(37, 99, 235, 0.12);
`;

const Icon = styled.div`
width: 52px;
  height: 52px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 12px;

  background: #eff6ff;

  font-size: 26px;
`;

const Title = styled.h3`
  margin: 22px 0 8px;

  font-size: 20px;
  font-weight: 700;

  color: #0f172a;
`;

const Description = styled.p`
  margin: 0;

  font-size: 14px;
  line-height: 1.5;

  color: #64748b;
`;

const Explore = styled.div`
margin-top: 120px;

  display: flex;
  align-items: center;
  gap: 8px;

  color: #2563eb;

  font-size: 14px;
  font-weight: 600;

  transition: 0.2s;

  ${TopicCard}:hover & {
    gap: 12px;
  }
`

export { Container, TopicCard, Icon, Title, Description, Explore }