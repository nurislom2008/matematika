import styled from "styled-components";

export const CarouselWrapper = styled.section`
  width: 100%;
  overflow: hidden;

  .swiper {
    width: 100%;
  }

  .swiper-pagination {
    bottom: 25px;
  }

  .swiper-pagination-bullet {
    width: 9px;
    height: 9px;
  }

  .swiper-pagination-bullet-active {
    width: 25px;
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    .swiper-pagination {
      bottom: 15px;
    }
  }
`;

export const Slide = styled.div`
  min-height: 500px;
  padding: 60px 8%;

  display: flex;
  align-items: center;
  justify-content: space-between;

  background: linear-gradient(
    135deg,
    #eff6ff 0%,
    #dbeafe 100%
  );

  @media (max-width: 1024px) {
    padding: 50px 5%;
  }

  @media (max-width: 768px) {
    min-height: 650px;
    padding: 40px 25px 60px;

    flex-direction: column;
    justify-content: center;
    text-align: center;
  }

  @media (max-width: 480px) {
    min-height: 600px;
    padding: 35px 20px 55px;
  }
`;

export const Content = styled.div`
  width: 52%;
  max-width: 600px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const Title = styled.h1`
  margin: 0;

  font-family: "Inter", sans-serif;
  font-size: 48px;
  line-height: 1.15;
  font-weight: 700;

  color: #0f172a;

  @media (max-width: 1024px) {
    font-size: 40px;
  }

  @media (max-width: 768px) {
    font-size: 34px;
  }

  @media (max-width: 480px) {
    font-size: 29px;
  }
`;

export const Description = styled.p`
  max-width: 520px;

  margin: 25px 0 30px;

  font-family: "Inter", sans-serif;
  font-size: 18px;
  line-height: 1.6;

  color: #475569;

  @media (max-width: 768px) {
    margin: 18px auto 25px;
    font-size: 16px;
    line-height: 1.5;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

export const Button = styled.button`
  padding: 14px 28px;

  border: none;
  border-radius: 10px;

  background: #2563eb;
  color: white;

  font-family: "Inter", sans-serif;
  font-size: 16px;
  font-weight: 600;

  cursor: pointer;
  transition: 0.3s;

  &:hover {
    transform: translateY(-2px);
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 480px) {
    padding: 12px 24px;
    font-size: 14px;
  }
`;

export const Image = styled.img`
  width: 540px;
  max-width: 42%;

  object-fit: contain;

  @media (max-width: 1024px) {
    width: 90%;
  }

  @media (max-width: 768px) {
    width: 80$;
    max-width: 80%;
    margin-top: 0;
  }

  @media (max-width: 480px) {
    width: 90%;
    max-width: 90%;
    margin-top: 0;
  }
`;