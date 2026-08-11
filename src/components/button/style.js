import styled from "styled-components";

const Button = styled.button`
  padding: 16px 33px;

  border-radius: 9px;
  border: none;

  background: green;
  color: var(--color-secondary);

  font-family: inherit;
  text-align: center;

  cursor: pointer;

  transition: 0.4s;

  &:hover {
    box-shadow: 7px 5px 56px -14px green;
  }

  &:active {
    transform: scale(0.97);
    box-shadow: 7px 5px 56px -10px green;
  }
`;

export { Button };