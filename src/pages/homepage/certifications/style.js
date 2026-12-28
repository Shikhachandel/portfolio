import styled from "styled-components";

export const CertificationsContainer = styled.section`
  grid-column: 1 / -1;
  min-width: 0;
  margin-top: 1rem;
  color: var(--pallet-4);
`;

export const CertificateList = styled.ul`
  display: grid;
  gap: 0.8rem;
  margin: 1.5rem 0 0;
  padding-left: 0;
  list-style: none;

  li {
    display: flex;
    align-items: flex-start;
    gap: 0.55rem;
  }

  li::before {
    color: var(--pallet-3);
    content: "★";
    flex-shrink: 0;
  }
`;

export const CertificateLink = styled.a`
  color: var(--pallet-3);
  font-weight: 700;
  text-underline-offset: 0.15em;

  &:hover {
    color: var(--homepage-hover-color, var(--pallet-3-hover));
  }
`;
