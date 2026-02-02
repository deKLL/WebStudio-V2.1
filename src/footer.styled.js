import styled from "styled-components";
let FooterContent = styled.footer`
    background-color: #2f2f2f;
    padding: 40px 20px;
    display: flex;
    justify-content: space-between;
    gap: 40px;
    color: #fff;
`;

let LeftUl = styled.ul`
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
`;

let FooterLogo = styled.h2`
    font-size: 26px;
    font-weight: 700;
    margin-bottom: 10px;
`;

let FooterLogoWeb = styled.span`
    color: #ff6c00;
`;

let Contacts = styled.li`
    color: rgba(255, 255, 255, 0.6);
    font-size: 14px;
`;

let FooterLi = styled.li`
    color: #fff;
    font-size: 14px;
`;

let Midul = styled.ul`
    list-style: none;
    padding: 0;
    color: #fff;
    font-size: 14px;
`;

let SocialUl = styled.ul`
    display: flex;
    gap: 10px;
    margin-top: 15px;
    list-style: none;
    padding: 0;
`;

let SocialLi = styled.li`
    width: 40px;
    height: 40px;
    background-color: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;

    img {
        width: 20px;
        height: 20px;
    }

    &:hover {
        background-color: #ff6c00;
    }
`;

let LastUl = styled.ul`
    list-style: none;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 20px;
`;

let LastLi = styled.li`
    color: #fff;
    font-size: 14px;
    font-weight: 600;
`;

let LastInput = styled.input`
    width: 360px;
    border-radius: 4px;
    outline: 1px #6d6e75 solid;
    background-color: rgba(255, 255, 255, 0);
    padding: 15px;
    color: #fff;
`;

let LastBtn = styled.button`
    padding: 15px 20px;
    background-color: #ff6c00;
    color: #fff;
    border: none;
    border-radius: 4px;
    margin-left: 10px;
    cursor: pointer;
    font-size: 14px;
    font-weight: 600;

    &:hover {
        background-color: #e65d00;
    }
`;

export {
    FooterContent,
    FooterLogo,
    Contacts,
    FooterLi,
    LeftUl,
    FooterLogoWeb,
    Midul,
    LastUl,
    LastLi,
    LastInput,
    LastBtn,
    SocialUl,
    SocialLi
};