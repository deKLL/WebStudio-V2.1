import {useState, Component} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {HeaderBg, AppInput, HeaderGroup, AppButton, AppLi, TaskCount, DeleteBtn, CheckBox, ClearAll} from "./todo.styled.js";

class TodoList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            todo: [],
            userValue: ""
        }
    }

    handleChange = (event) => {
        this.setState({
            userValue: event.target.value
        })
    }
    addTask = (event) => {
        event.preventDefault()
        const {todo, userValue} = this.state
        if (userValue.trim() === '') return;
        const newTodo = {
            id: Date.now(),
            userText: userValue,
            completed: false
        }
        this.setState({
            todo: [...todo, newTodo],
            userValue: ""
        })
    }
    deleteTask = (id) => {
        this.setState((prevState) => ({
            todo: prevState.todo.filter(item => item.id !== id)
        }))
    }
    toggleTask = (id) => {
        this.setState((prevState) => ({
            todo: prevState.todo.map(item => item.id === id ? {...item, completed: ! item.completed} : item),
        }))
    }
    clearAll = () => {
        this.setState({
            todo: []
        })
    }


    render() {
        return (
            <>
                <form onSubmit={this.addTask}>
                    <HeaderBg>
                        <HeaderGroup>
                            <AppInput placeholder="Write your task..." type="text" value={this.state.userValue}
                                      onChange={this.handleChange}/>
                            <AppButton type="submit">+</AppButton>
                        </HeaderGroup>
                    </HeaderBg>
                    <TaskCount>Total tasks: {this.state.todo.length}</TaskCount>
                    <TaskCount>Completed:{this.state.todo.filter(item => item.completed).length}</TaskCount>
                    <ClearAll onClick={this.clearAll}>Clear All</ClearAll>
                    <ol>
                        {this.state.todo.map((item) => (
                            <AppLi key={item.id} className={item.completed ? "crossingbtn" : ""}>
                                {item.userText}
                                <CheckBox type="checkbox" checked={item.completed} onChange={()=>this.toggleTask(item.id)}/>
                                <DeleteBtn type="button" onClick={() => this.deleteTask(item.id)}>
                                    Delete
                                </DeleteBtn>
                            </AppLi>
                        ))}
                    </ol>

                </form>

            </>
        )
    }
}

export default TodoList

