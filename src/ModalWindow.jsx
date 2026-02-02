import {
    ModalOverlay,
    ModalWindowAll,
    ModalH3,
    ModalDescription,
    ModalInput,
    ModalSendBtn,
    ModalForm,
    ModalLabel,

} from "./modalwindow.styled";

function ModalWindow() {
    return (
        <ModalOverlay>
            <ModalWindowAll>
                <ModalH3>Залиште свої дані, ми вам передзвонимо</ModalH3>
                <ModalForm>
                    <ModalDescription>Ім'я</ModalDescription>
                    <ModalInput type="text" />

                    <ModalDescription>Телефон</ModalDescription>
                    <ModalInput type="text" />

                    <ModalDescription>Пошта</ModalDescription>
                    <ModalInput type="text" />

                    <ModalDescription>Коментар</ModalDescription>
                    <ModalInput type="text" placeholder="Введіть текст" />

                    <ModalLabel>
                        <input type="checkbox" />
                        <p>
                            Погоджуюся з розсилкою та приймаю{" "}
                            <a href="#">Умови договору</a>
                        </p>
                    </ModalLabel>
                </ModalForm>

                <ModalSendBtn>Відправити</ModalSendBtn>
            </ModalWindowAll>
        </ModalOverlay>
    );
}

export default ModalWindow;