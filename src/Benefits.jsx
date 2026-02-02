import { BenefitsUl, BenefitsImg, BenefitsLi, BenefitsH4, BenefitsP } from "./benefits.styled"

function Benefits() {
    return (
        <>
            <BenefitsUl>
                <BenefitsLi>
                    <BenefitsImg src="https://www.fearfreehappyhomes.com/wp-content/uploads/2021/04/bigstock-Kitten-In-Pink-Blanket-Looking-415440131.jpg" alt="kitten" />
                    <BenefitsH4>УВАГА ДО ДЕТАЛЕЙ</BenefitsH4>
                    <BenefitsP>Ідейні міркування, і навіть початок повсякденної роботи з формування позиції.</BenefitsP>
                </BenefitsLi>
                <BenefitsLi>
                    <BenefitsImg src="https://openfarmpet.com/cdn/shop/articles/Open-Farm-Blog-Post-Photo-Best-New-Kitten-Checklist_7927c24f-8ae7-4b23-913a-d61c7f095a98.jpg?v=1745293587&width=1100" alt="kitten" />
                    <BenefitsH4>ПУНКТУАЛЬНІСТЬ</BenefitsH4>
                    <BenefitsP>Завдання організації, особливо рамки і місце навчання кадрів тягне у себе.</BenefitsP>
                </BenefitsLi>
                <BenefitsLi>
                    <BenefitsImg src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Red_Kitten_01.jpg/2560px-Red_Kitten_01.jpg" alt="kitten" />
                    <BenefitsH4>ПЛАНУВАННЯ</BenefitsH4>
                    <BenefitsP>Так само консультація з широким активом значною мірою зумовлює.</BenefitsP>
                </BenefitsLi>
                <BenefitsLi>
                    <BenefitsImg src="https://www.animalfriends.co.uk/siteassets/media/images/article-images/cat-articles/38_afi_article1_caring-for-a-kitten-tips-for-the-first-month.png" alt="kitten" />
                    <BenefitsH4>ПЛАНУВАННЯ</BenefitsH4>
                    <BenefitsP>Значимість цих проблем настільки очевидна, що реалізація планових завдань.</BenefitsP>
                </BenefitsLi>
            </BenefitsUl>
        </>
    )
}

export default Benefits