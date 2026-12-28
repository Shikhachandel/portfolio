import { Link } from "react-router-dom";
import styled from "styled-components";
import { device } from "../../utils/global-constants";

export const EducationBoxContiner = styled.div`
    border: 1px solid var(--pallet-3);
    border-radius: 4px;
    box-shadow: 0px 0px 1px  var(--pallet-3);
    color: var(--pallet-4);
    transition: box-shadow 0.4s ease-in-out;
    max-width: 100%;
    min-width: 0;
    box-sizing: border-box;
    overflow-wrap: anywhere;
    word-break: break-word;
    &:hover{
        box-shadow: 0px 0px 15px 5px var(--pallet-3);
    }
`

export const EducationImageBox = styled.div`
    overflow: hidden;
    line-height: 0%;
    height: 200px;
    @media ${device.tabletS} {
        height: auto;
    }
`

export const EducationImage = styled.img`
    width: 100%;
    max-height: 100%;
    height: -webkit-fill-available;
    object-fit: cover;
    transition: 0.5s ease all;
    border-radius: 4px 4px 0 0;
    &:hover {
        transform: scale(1.3);
    }
    cursor: pointer;

    @media ${device.tabletS} {
        height: 150px;
    }
`


export const EducationTextContent = styled.div`
    padding: 1rem 2rem;

    @media ${device.mobileL} {
        padding: 1rem;
        font-size: 1rem;
    }
`

export const EducationTitle = styled.div`
    padding-bottom: 1rem;
    font-size: 1.3rem;
    font-weight: bold;

    @media ${device.mobileL} {
        font-size: 1.4rem;
    }
`

export const EducationDescription = styled.div`
    color: var(--pallet-4);
    padding-bottom: 1rem;
    font-family: 'Source Sans 3', sans-serif;
    font-weight: 200;
    
    @media ${device.mobileL} {
        font-size: 1rem;
    }
`

export const EducationLink = styled(Link)`
    text-decoration: none;
    color: var(--pallet-3);
    cursor: pointer;
    &:hover{
        color: var(--pallet-3-hover);
    }

    @media ${device.mobileL} {
        font-size: 1rem;
    }
`
