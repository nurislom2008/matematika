import styled from "styled-components";

export const CarouselWrapper = styled.section`
  width: 100%;
`;

export const Slide = styled.div`
  min-height: 500px;
  padding: 60px 8%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: #f8fafc;
`;

export const Content = styled.div`
  max-width: 550px;
`;

export const Title = styled.h1`
  margin: 0 0 20px;

  font-family: "Inter", sans-serif;
  font-size: 48px;
  line-height: 1.15;
  font-weight: 700;

  color: #0f172a;
`;

export const Description = styled.p`
  margin-bottom: 30px;

  font-family: "Inter", sans-serif;
  font-size: 18px;
  line-height: 1.6;

  color: #0f172a;
`;

export const Button = styled.button`
  padding: 14px 28px;

  border: none;
  border-radius: 10px;

  background: #2563eb;
  color: white;

  font-size: 16px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }
`;

export const Image = styled.img`
  width: 420px;
  max-width: 40%;

  object-fit: contain;
`;