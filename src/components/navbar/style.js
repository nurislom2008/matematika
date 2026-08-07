import styled from "styled-components";
import { NavLink } from "react-router-dom";

const Container = styled.div`
display: flex;
flex-direction: column;
justify-content: center;
`

const Wrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    
    color: var(--color-background);
    padding: var(--padding);
    height: 64px;
    font-size: 16px;
    width: 100%;
    max-width: 1440px;
`;

const Section = styled.div`
box-sizing: border-box;
display: flex;
align-items: center;
justify-content: center;
width: 200px;
height: 64px;
cursor: ${({logo}) => logo && `pointer`};

.active{
    color: green;}
`;

const Logo = styled.img`
    width: 100%;
    height: 64px;
    background-color: transparent;
    object-fit: cover;
`;

const Main = styled.div`
width: 100%;
display: flex;
justify-content: center;
background-color: var(--color-primary);
`

const Link = styled(NavLink)`
text-decoration: none;
padding: 0 32px;
color: var(--color-text);
`

export { Container, Wrapper, Section, Logo, Link, Main };