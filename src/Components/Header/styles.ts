import styled from "styled-components";

export const HeaderContainer = styled.header`
  background-color: #fff0e6;
  padding: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const Logo = styled.h1`
  font-size: 24px;
  color: #e66767;
  border: 2px solid #e66767;
  padding: 4px 12px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    opacity: 0.8;
  }
`;
