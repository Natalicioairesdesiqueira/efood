import styled from "styled-components";

export const Container = styled.div`
  max-width: 1024px;
  margin: 0 auto;
`;

export const Hero = styled.section`
  background-color: #fff0e6;
  padding: 40px 24px;
  text-align: center;
`;

export const HeroTexto = styled.h1`
  font-size: 36px;
  color: #333;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.3;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
  padding: 32px 24px;
`;
