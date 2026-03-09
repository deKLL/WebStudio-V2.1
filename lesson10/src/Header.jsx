import { AStyles, StyledTest } from "./header.styled"

function Header() {
    return (
        <>
            <header>
                <StyledTest>
                    <li><AStyles href="#">Main Page</AStyles></li>
                    <li><AStyles href="#">Studio</AStyles></li>
                    <li><AStyles href="#">Portfolio</AStyles></li>
                    <li><AStyles href="#">Contacts</AStyles></li>
                    <li><AStyles href="#">testemail@proton.me</AStyles></li>
                    <li><AStyles href="#">+380(99-999)99-99</AStyles></li>
                </StyledTest>
            </header>
        </>
    )
}

export default Header