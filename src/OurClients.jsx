import { UlClients, DivClients, LiClients } from "./ourclients.styled"

function OurClients() {
    return(
        <>
        <UlClients>
            <LiClients><DivClients><img src="/src/images/Union.png" alt=""/></DivClients></LiClients>
            <LiClients><DivClients><img src="/src/images/group.png" alt=""/></DivClients></LiClients>
            <LiClients><DivClients><img src="/src/images/group1.png" alt=""/></DivClients></LiClients>
            <LiClients><DivClients><img src="/src/images/Logo.png" alt=""/></DivClients></LiClients>
            <LiClients><DivClients><img src="/src/images/group2.png" alt=""/></DivClients></LiClients>
            <LiClients><DivClients><img src="/src/images/group3.png" alt=""/></DivClients></LiClients>
        </UlClients>
        </>
    )
}

export default OurClients