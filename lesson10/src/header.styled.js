import styled from "styled-components";

let StyledTest = styled.ul`
    margin: 0 auto;
    width: 1200px;
    gap: 120px;
    list-style: none;
    display: flex;
`
let AStyles = styled.a`
    color: #000;
    text-decoration: none;
    &:hover{
        color: #2d00aaff;
        transition: 0.3s;
    }
`

export { StyledTest, AStyles }