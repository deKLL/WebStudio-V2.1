import styled from "styled-components";

let BenefitsUl = styled.ul`
    padding: 100px;
    gap: 30px;
    display: flex;
    justify-content: center;
`

let BenefitsImg = styled.img`
    width: 270px;
    height: 120px;
`

let BenefitsLi = styled.li`
    list-style: none;
    height: 250px;
    width: 270px;
`

let BenefitsP = styled.p`
    font-family: "Roboto", sans-serif;
    font-size: 14px
    color: #757575;
`

let BenefitsH4 = styled.h4`
    font-family: "Roboto", sans-serif;
    font-size: 14px;
    color: #000;
`

export {BenefitsImg, BenefitsUl, BenefitsLi, BenefitsP, BenefitsH4}