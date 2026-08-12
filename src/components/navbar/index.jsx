// import React from "react";
// import { Outlet, useNavigate } from "react-router-dom";
// import { Container, Wrapper, Section, Logo, Link, Main } from "./style";
// import LogoImg from "../../assets/img/logo.png";
// import { navbar} from "../../utils/navbar";
// import Button from "../button";

// export const Navbar = () => {
//     const navigate = useNavigate();
//     return (
//         <Container>
//                 <Main>
//                     <Wrapper>
//                     <Section onClick={() => navigate("/home") } logo>
//                         <Logo src={LogoImg} alt="Logo" />
//                     </Section>
//                     <Section>
//                         {
//                             navbar.map(({id, name, path}) => {
//                                 return (
//                                     <Link className={({isActive}) => isActive && `active`} key={id} to={path}>
//                                         {name}
//                                     </Link>
//                                 );
//                             })  
//                         }
//                     </Section>
//                     <Section>
//                         <Button>Sign in</Button>
//                     </Section>
//                 </Wrapper>
//                 </Main>
//             <Outlet />
//         </Container>
//     );
// }

// export default Navbar;

import React, { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";

import {
  Container,
  Wrapper,
  Section,
  Logo,
  Link,
  Main,
  MenuButton,
  MobileMenu,
} from "./style";

import LogoImg from "../../assets/img/logo.png";
import { navbar } from "../../utils/navbar";
import Button from "../button";

export const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <Container>
      <Main>
        <Wrapper>

          {/* LOGO */}
          <Section
            onClick={() => navigate("/home")}
            logo
          >
            <Logo src={LogoImg} alt="Logo" />
          </Section>


          {/* DESKTOP LINKS */}
          <Section className="desktop-links">
            {navbar.map(({ id, name, path }) => (
              <Link
                key={id}
                to={path}
                className={({ isActive }) =>
                  isActive ? "active" : ""
                }
              >
                {name}
              </Link>
            ))}
          </Section>


          {/* SIGN IN */}
          <Section className="desktop-button">
            <Button>Sign in</Button>
          </Section>


          {/* MOBILE MENU BUTTON */}
          <MenuButton
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </MenuButton>

        </Wrapper>


        {/* MOBILE LINKS */}
        <MobileMenu open={menuOpen}>
          {navbar.map(({ id, name, path }) => (
            <Link
              key={id}
              to={path}
              onClick={closeMenu}
              className={({ isActive }) =>
                isActive ? "active" : ""
              }
            >
              {name}
            </Link>
          ))}

          <Button onClick={closeMenu}>
            Sign in
          </Button>
        </MobileMenu>

      </Main>

      <Outlet />
    </Container>
  );
};

export default Navbar;