import styled from "styled-components";
import { device } from "../../../utils/global-constants";

export const AffiliationsContainer = styled.section`
  max-width: 1440px;
  margin: 2rem auto 3rem;
  padding: 0 10em;
  color: var(--pallet-4);

  @media ${device.laptop} {
    padding: 0 4em;
  }

  @media ${device.mobileL} {
    padding: 0 1rem;
  }
`;

export const AffiliationsHeading = styled.h2`
  margin: 0;
  color: var(--pallet-4);
  font-family: "Source Serif 4", serif;
  font-size: 2rem;
  line-height: 1.2;
`;

export const AffiliationList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 2rem;
  margin-top: 1.5rem;

  @media ${device.mobileL} {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
`;

export const AffiliationLink = styled.a`
  display: flex;
  min-width: 0;
  align-items: center;
  gap: 1.25rem;
  padding: 1rem 1.25rem;
  border: 1px solid color-mix(in srgb, var(--pallet-3) 30%, transparent);
  border-radius: 10px;
  color: inherit;
  text-decoration: none;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    border-color: color-mix(in srgb, var(--pallet-3) 60%, transparent);
    box-shadow: 0 0 10px color-mix(in srgb, var(--pallet-3) 24%, transparent);
  }
`;

export const AffiliationMark = styled.span`
  flex: 0 0 auto;
  color: var(--pallet-3);
  font-family: "Source Serif 4", serif;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  letter-spacing: 0.04em;
`;

export const AffiliationLogo = styled.img`
  flex: 0 0 110px;
  width: 110px;
  height: 70px;
  object-fit: contain;
`;

export const AffiliationName = styled.span`
  min-width: 0;
  font-size: 1rem;
  line-height: 1.35;
`;
