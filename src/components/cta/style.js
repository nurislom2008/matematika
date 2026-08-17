import styled from "styled-components";

const Section = styled.section`
  width: 100%;

  padding: 100px 0;

  background: #2563eb;

  position: relative;

  overflow: hidden;

  box-sizing: border-box;

  @media (max-width: 900px) {
    padding: 80px 0;
  }

  @media (max-width: 600px) {
    padding: 65px 0;
  }
`;

const Container = styled.div`
  position: relative;

  width: 100%;
  max-width: 1200px;

  min-height: 330px;

  margin: 0 auto;
  padding: 0 30px;

  display: flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;

  @media (max-width: 600px) {
    min-height: 360px;

    padding: 0 20px;
  }
`;

const Content = styled.div`
  position: relative;

  z-index: 2;

  display: flex;
  flex-direction: column;
  align-items: center;

  text-align: center;
`;

const Title = styled.h2`
  margin: 0;

  font-size: 46px;
  line-height: 1.2;

  font-weight: 700;

  color: white;

  span {
    color: #dbeafe;
  }

  @media (max-width: 900px) {
    font-size: 38px;
  }

  @media (max-width: 600px) {
    font-size: 30px;

    br {
      display: none;
    }
  }

  @media (max-width: 400px) {
    font-size: 27px;
  }
`;

const Description = styled.p`
  margin: 20px 0 30px;

  font-size: 17px;
  line-height: 1.6;

  color: #dbeafe;

  @media (max-width: 600px) {
    font-size: 14px;

    br {
      display: none;
    }
  }
`;

const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;

  gap: 12px;

  padding: 15px 30px;

  border: none;
  border-radius: 10px;

  background: white;

  color: #2563eb;

  font-size: 16px;
  font-weight: 700;

  cursor: pointer;

  transition: 0.3s ease;

  span {
    font-size: 22px;

    transition: 0.3s ease;
  }

  &:hover {
    transform: translateY(-3px);

    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);

    span {
      transform: translateX(5px);
    }
  }

  &:active {
    transform: scale(0.97);
  }

  @media (max-width: 600px) {
    width: 100%;

    max-width: 220px;

    padding: 13px 25px;

    font-size: 15px;
  }
`;

const MathSymbol = styled.div`
  position: absolute;

  color: white;

  opacity: 0.12;

  font-size: 80px;

  font-weight: 700;

  user-select: none;

  &.symbol1 {
    top: 20px;
    left: 5%;
    transform: rotate(-15deg);
  }

  &.symbol2 {
    top: 30px;
    right: 8%;
    transform: rotate(15deg);
  }

  &.symbol3 {
    bottom: 20px;
    left: 12%;
    transform: rotate(10deg);
  }

  &.symbol4 {
    bottom: 10px;
    right: 15%;
    transform: rotate(-10deg);
  }

  &.symbol5 {
    top: 45%;
    left: 2%;
    font-size: 55px;
  }

  @media (max-width: 600px) {
    font-size: 50px;

    &.symbol1 {
      left: 2%;
    }

    &.symbol2 {
      right: 2%;
    }

    &.symbol3 {
      left: 5%;
    }

    &.symbol4 {
      right: 5%;
    }

    &.symbol5 {
      font-size: 40px;
    }
  }
`;

export {
  Section,
  Container,
  Content,
  Title,
  Description,
  Button,
  MathSymbol,
};