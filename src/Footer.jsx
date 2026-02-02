import {
    FooterContent,
    FooterLogo,
    Contacts,
    FooterLi,
    LeftUl,
    FooterLogoWeb,
    Midul,
    LastUl,
    LastLi,
    LastInput, SocialUl, SocialLi,
    LastBtn,
} from "./footer.styled.js"

function Footer() {
    return (
        <>
            <FooterContent>
                <LeftUl>
                    <FooterLogo>
                        <FooterLogoWeb>Web</FooterLogoWeb>Studio
                    </FooterLogo>

                    <FooterLi>м. Київ, пр-т Лесі Українки, 26</FooterLi>
                    <Contacts>info@devstudio.com</Contacts>
                    <Contacts>+38 096 111 11 11</Contacts>
                </LeftUl>

                <Midul>
                    <li>ПРИЄДНУЙТЕСЬ</li>

                    <SocialUl>
                        <SocialLi><img src="/images/instagram.svg" alt="Instagram" /></SocialLi>
                        <SocialLi><img src="/images/twitter.svg" alt="Twitter" /></SocialLi>
                        <SocialLi><img src="/images/facebook.svg" alt="Facebook" /></SocialLi>
                        <SocialLi><img src="/images/linkedin.svg" alt="LinkedIn" /></SocialLi>
                    </SocialUl>
                </Midul>

                <LastUl>
                    <LastLi>ПІДПИШІТЬСЯ НА РОЗСИЛКУ</LastLi>

                    <div>
                        <LastInput type="text" placeholder="E-mail" />
                        <LastBtn>Підписатися</LastBtn>
                    </div>
                </LastUl>
            </FooterContent>
        </>
    );
}

export default Footer;