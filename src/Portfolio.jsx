import styled from "styled-components";
import { Navigation, Options, Grid, CardItem, Thumb, Overlay, Meta, Title, Category } from "./portfolio-styled.js"
function Portfolio() {
    return (
        <>
            <Navigation>
                <Options>Усі</Options>
                <Options>Веб-сайти</Options>
                <Options>Додатки</Options>
                <Options>Дизайн</Options>
                <Options>Маркетинг</Options>
            </Navigation>
            <Grid>
                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio1.jpg" alt="Технокряк" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Технокряк</Title>
                        <Category>Веб-сайт</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio2.jpg" alt="Постер New Orlean vs Golden Star" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Постер New Orlean vs Golden Star</Title>
                        <Category>Дизайн</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio3.jpg" alt="Ресторан Seafood" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Ресторан Seafood</Title>
                        <Category>Додаток</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio4.jpg" alt="Проєкт Prime" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Проєкт Prime</Title>
                        <Category>Маркетинг</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio5.jpg" alt="Проєкт Boxes" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Проєкт Boxes</Title>
                        <Category>Додаток</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio6.jpg" alt="Inspiration has no Borders" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Inspiration has no Borders</Title>
                        <Category>Веб-сайт</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio7.jpg" alt="Видання Limited Edition" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Видання Limited Edition</Title>
                        <Category>Дизайн</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio8.jpg" alt="Проєкт LAB" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Проєкт LAB</Title>
                        <Category>Маркетинг</Category>
                    </Meta>
                </CardItem>

                <CardItem>
                    <Thumb>
                        <img src="/src/images/portfolio9.jpg" alt="Growing Business" style={{width: '100%'}} />
                        <Overlay>
                            Ресурс пропонує комплексні пропозиції з різним рівнем функціоналу та сервісів. Все це дозволить відвідувачу отримати вичерпні відомості про компанію чи приватну особу.
                        </Overlay>
                    </Thumb>
                    <Meta>
                        <Title>Growing Business</Title>
                        <Category>Додаток</Category>
                    </Meta>
                </CardItem>
            </Grid>
        </>
    )
}
export default Portfolio