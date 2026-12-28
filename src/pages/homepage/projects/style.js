import styled from "styled-components";
import { device } from "../../../utils/global-constants";
import { BoxContainer, ProjectImage } from "../../../components/project-box/style";

export const ProjectsContainer = styled.div`
    grid-column: 1 / -1;
    min-width: 0;
    margin-top: 2rem;
`

export const ProjectsGrid = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-template-rows: auto 2fr;
    grid-gap: 20px;

    ${BoxContainer} {
        border-radius: 10px;
        border-color: color-mix(in srgb, var(--pallet-3) 35%, transparent);
        box-shadow: 0 0 4px color-mix(in srgb, var(--pallet-3) 16%, transparent);
        transition: box-shadow 0.3s ease, border-color 0.3s ease;

        ${ProjectImage} {
            border-radius: 10px 10px 0 0;
        }

        &:hover {
            border-color: color-mix(in srgb, var(--pallet-3) 60%, transparent);
            box-shadow: 0 0 10px color-mix(in srgb, var(--pallet-3) 32%, transparent);
        }
    }

    @media ${device.tabletS} {
        grid-template-columns: 1fr;
    }
`

export const ViewAllLink = styled.a`
    display: inline-block;
    margin-top: 1rem;
    color: var(--pallet-3);
    font-weight: 700;
    text-underline-offset: 0.2em;

    &:hover {
        color: var(--pallet-3-hover);
    }
`;






