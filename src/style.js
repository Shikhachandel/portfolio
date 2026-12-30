import styled, { createGlobalStyle } from "styled-components";
import { device } from "./utils/global-constants";

export const GlobalStyle = createGlobalStyle`
  html {
    height: 100%;
    width: 100%;
    font-size: 100%;

    @media ${device.tablet} {
      font-size: 90%;
    }
    @media ${device.mobileL} {
      font-size: 90%;
    }
  }

  body{
    margin: 0;
    padding: 0;
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 500;
    color: var(--pallet-4);
    min-height: 100vh;
    background: var(--pallet-2)
  }

  .light p {
    color: #000;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Source Serif 4', serif;
  }
`

export const Background = styled.div`
  background: var(--pallet-1);
  width: 100%;
  min-height: 100vh;
  background-attachment: fixed;
`
