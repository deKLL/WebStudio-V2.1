import { TaskImg, TaskUl, TaskLi, TaskDiv, TaskP } from "./tasks.styled"
function Tasks() {
    return(
        <>
            <TaskUl>
                <TaskLi><TaskDiv><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGPwSpT3HvNJjIExYIXBY-XrrM-ddIW9ld-A&s"/><TaskP>Десктопні додатки</TaskP></TaskDiv></TaskLi>
                <TaskLi><TaskDiv><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGPwSpT3HvNJjIExYIXBY-XrrM-ddIW9ld-A&s"/><TaskP>Мобільні додатки</TaskP></TaskDiv></TaskLi>
                <TaskLi><TaskDiv><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGPwSpT3HvNJjIExYIXBY-XrrM-ddIW9ld-A&s"/><TaskP>Дизайнерські рішення</TaskP></TaskDiv></TaskLi>
            </TaskUl>
        </>
    )
}
export default Tasks