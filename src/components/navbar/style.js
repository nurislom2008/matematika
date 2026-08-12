// import styled from "styled-components";
// import { NavLink } from "react-router-dom";

// const Container = styled.div`
// display: flex;
// flex-direction: column;
// justify-content: center;
// `

// const Wrapper = styled.div`
//     display: flex;
//     align-items: center;
//     justify-content: space-between;
    
//     color: var(--color-background);
//     padding: var(--padding);
//     height: 64px;
//     font-size: 16px;
//     width: 100%;
//     max-width: 1440px;
// `;

// const Section = styled.div`
// box-sizing: border-box;
// display: flex;
// align-items: center;
// justify-content: center;
// width: 200px;
// height: 64px;
// cursor: ${({logo}) => logo && `pointer`};

// .active{
//     color: green;}
// `;

// const Logo = styled.img`
//     width: 100%;
//     height: 64px;
//     background-color: transparent;
//     object-fit: cover;
// `;

// const Main = styled.div`
// width: 100%;
// display: flex;
// justify-content: center;
// background-color: var(--color-primary);
// `

// const Link = styled(NavLink)`
// text-decoration: none;
// padding: 0 32px;
// color: var(--color-text);
// `

// export { Container, Wrapper, Section, Logo, Link, Main };

// import styled from "styled-components";
// import { NavLink } from "react-router-dom";

// const Container = styled.div`
//   display: flex;
//   flex-direction: column;
//   justify-content: center;
//   width: 100%;
// `;

// const Wrapper = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;

//   color: var(--color-background);
//   padding: var(--padding);

//   height: 64px;
//   width: 100%;
//   max-width: 1440px;

//   box-sizing: border-box;

//   @media (max-width: 768px) {
//     height: 60px;
//     padding: 0 20px;
//   }
// `;

// const Section = styled.div`
//   box-sizing: border-box;

//   display: flex;
//   align-items: center;
//   justify-content: center;

//   width: 200px;
//   height: 64px;

//   cursor: ${({ logo }) => (logo ? "pointer" : "default")};

//   @media (max-width: 768px) {
//     width: auto;
//     height: 60px;
//   }
// `;

// const Logo = styled.img`
//   width: 100%;
//   height: 64px;

//   background-color: transparent;
//   object-fit: cover;

//   @media (max-width: 768px) {
//     width: 150px;
//     height: 55px;
//   }

//   @media (max-width: 480px) {
//     width: 125px;
//   }
// `;

// const Main = styled.div`
//   width: 100%;

//   display: flex;
//   justify-content: center;

//   background-color: var(--color-primary);
// `;

// const Link = styled(NavLink)`
//   position: relative;

//   text-decoration: none;

//   padding: 0 32px;

//   color: var(--color-text);

//   font-size: 16px;
//   transition: 0.2s ease;

//   &:hover {
//     color: var(--color-primary);
//   }

//   &.active {
//     color: green;
//     font-weight: 600;
//   }

//   @media (max-width: 768px) {
//     padding: 0 15px;
//     font-size: 14px;
//   }
// `;

// export {
//   Container,
//   Wrapper,
//   Section,
//   Logo,
//   Link,
//   Main,
// };

import styled from "styled-components";
import { NavLink } from "react-router-dom";


export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
`;


export const Main = styled.div`
  width: 100%;

  display: flex;
  flex-direction: column;
  align-items: center;

  background-color: var(--color-primary);
`;


export const Wrapper = styled.div`
  width: 100%;
  max-width: 1440px;

  height: 64px;

  padding: 0 40px;

  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: space-between;

  color: var(--color-background);

  @media (max-width: 768px) {
    height: 60px;
    padding: 0 20px;
  }
`;


export const Section = styled.div`
  box-sizing: border-box;

  display: flex;
  align-items: center;
  justify-content: center;

  height: 64px;

  cursor: ${({ logo }) =>
    logo ? "pointer" : "default"};

  &:nth-child(2) {
    flex: 1;
  }

  @media (max-width: 768px) {
    height: 60px;

    &.desktop-links,
    &.desktop-button {
      display: none;
    }
  }
`;


export const Logo = styled.img`
  width: 180px;
  height: 64px;

  object-fit: cover;

  @media (max-width: 768px) {
    width: 145px;
    height: 55px;
  }

  @media (max-width: 480px) {
    width: 125px;
  }
`;


export const Link = styled(NavLink)`
  position: relative;

  text-decoration: none;

  padding: 0 20px;

  color: var(--color-background);

  font-size: 16px;
  font-weight: 500;

  transition: 0.2s ease;

  &:hover {
    opacity: 0.7;
  }

  &.active {
    font-weight: 700;
  }

  @media (max-width: 768px) {
    padding: 12px 0;

    font-size: 17px;
  }
`;


/* HAMBURGER */

export const MenuButton = styled.button`
  display: none;

  border: none;
  background: transparent;

  color: white;

  font-size: 27px;

  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;


/* MOBILE MENU */

export const MobileMenu = styled.div`
  display: none;

  @media (max-width: 768px) {
    width: 100%;

    padding: ${({ open }) =>
      open ? "20px" : "0 20px"};

    box-sizing: border-box;

    display: flex;
    flex-direction: column;
    align-items: center;

    gap: ${({ open }) =>
      open ? "10px" : "0"};

    max-height: ${({ open }) =>
      open ? "400px" : "0"};

    overflow: hidden;

    opacity: ${({ open }) =>
      open ? "1" : "0"};

    transition:
      max-height 0.3s ease,
      opacity 0.3s ease,
      padding 0.3s ease;

    background-color: var(--color-primary);
  }
`;