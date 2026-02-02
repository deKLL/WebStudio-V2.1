import styled from "styled-components";

let StyledTest = styled.ul`
    margin-top: 32px;
    font-family: Roboto, sans-serif;
    gap: 120px;
    list-style: none;
    display: flex;
    justify-content: center;
`
let AStyles = styled.a`
    color: #000;
    text-decoration: none;

    &:hover {
        color: #2d00aaff;
        transition: 0.3s;
    }
`
let ALogo = styled(AStyles)`
    font-family: "Raleway", sans-serif;
    font-weight: 700;
    font-size: 26px;
`
let ALogoSpan = styled.span`
    color: #2196F3;
`


export {StyledTest, AStyles, ALogo, ALogoSpan }