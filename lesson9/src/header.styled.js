import styled from "styled-components";
import React from "react";

const StyledTest = styled.ul`
    margin: 0 auto;
    width: 1200px;
    gap: 120px;
    list-style: none;
    text-decoration: none;
    display: flex;
`;

const AStyles = styled.a`
    color: #000a86;
    text-decoration: none;
    &:hover {
        color: #747bff;
    }
    
`
export { StyledTest, AStyles };