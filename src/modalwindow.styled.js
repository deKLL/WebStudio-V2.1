import styled from "styled-components";

let ModalOverlay = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 999;
`;

let ModalH3 = styled.h3`
    font-family: "Roboto", sans-serif;
    font-size: 20px;
    font-weight: 700;
`
let ModalDescription = styled.p`
    font-family: "Roboto", sans-serif;
    font-size: 12px;
    color: #757575;
`
let ModalInput = styled.input`
    border: none;
    outline: 1px solid rgba(33, 33, 33, 0.2);
    border-radius: 4px;
`
let ModalWindowAll = styled.div`
    background-color: #fff;
    padding: 40px;
    border-radius: 8px;
    width: 500px;
    max-width: 90%;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    position: relative;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;
let ModalSendBtn = styled.button`
    font-family: "Roboto", sans-serif;
    font-size: 16px;
    color: #fff;
    background-color: #2176F3;
    padding: 10px 52px;
    border: none;
    border-radius: 4px;
    
`
let LicenseLink = styled.a`
    color: #2196F3;
    text-decoration: underline;
`
let LicenseP = styled.p`
    color: #757575;
`
let ModalForm = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
`;

let ModalLabel = styled.label`
    display: flex;
    align-items: flex-start;
    gap: 10px;
    font-size: 12px;
    color: #757575;

    input[type="checkbox"] {
        margin-top: 3px;
    }

    a {
        color: #2196F3;
        text-decoration: underline;
    }
`;

export { ModalH3, ModalDescription, ModalInput, ModalWindowAll, ModalSendBtn, LicenseP, LicenseLink, ModalForm, ModalLabel, ModalOverlay }