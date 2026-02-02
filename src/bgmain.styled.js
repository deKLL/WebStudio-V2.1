import styled from "styled-components";

let MainPlace = styled.div`
    padding: 300px 0;
    background-image: url('https://www.diamondpet.com/wp-content/uploads/2021/03/kitten-sitting-on-floor-031621.jpg');
    background-repeat: no-repeat;
    background-size: cover;
`

let H1Main = styled.h1`
    text-align: center;
    margin: 0 auto;
    text-transform: uppercase;
    font-family: "Roboto", sans-serif;
    color: #FFF;
    font-size: 45px;
    max-width: 696px;
`

let ButtonMain = styled.button`
    display: block;
    margin: 30px auto;
    background-color: #2196F3;
    color: #FFF;
    font-size: 16px;
    border: none;
    padding: 10px 32px;
    font-family: "Roboto" sans-serif;
    border-radius: 4px;
`

export { MainPlace, H1Main, ButtonMain }