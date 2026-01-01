import { useEffect, useState } from "react"
import { deleteTodoById, retrieveAllTodosForUsername } from "./api/TodoApiService"
import { useAuth } from "./security/AuthContext"

export default function ListTodosComponent() {

    const today = new Date()

    const authContext = useAuth()

    const username = authContext.username

    console.log("Auth username:", username)

    const targetDate = new Date(today.getFullYear()+12, today.getMonth(), today.getDate())

    const [todos, setTodos] = useState([])

    const [message, setMessage] = useState(null)

    useEffect(() => {
        if(username) {
            refreshTodos()
        }
    }, [username])


    function refreshTodos() {
        retrieveAllTodosForUsername(username)
            .then (response => {
                setTodos(response.data)
            }
            )
            .catch ((error) => errorResponse(error))
    }

    function errorResponse(error) {
        console.log(error)
    }

    function deleteTodo(id) {
        deleteTodoById(username, id)
        .then(
            () => {
                setMessage(`Delete todo with ${id} successfully`)
                refreshTodos()
            }
        )
        .catch ((error) => errorResponse(error))
    }

    return (
        <div className="container">
            <h1>Things You Want To Do!</h1>
            
            { message && <div className="alert alert-warning">{ message }</div> }

            <div>
                Todo Details
                <table id="todoList" border='10' className='table'>
                    <thead>
                        <tr>
                            <th>Description</th>
                            <th>Target Date</th>
                            <th>Done ?</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            todos.map(
                                todo => (
                                    <tr key={ todo.id }>
                                        <td>{ todo.description }</td>
                                        {/* <td>{ todo.targetDate.toDateString() }</td> */}
                                        <td>{ todo.targetDate.toString() }</td>
                                        <td>{ todo.done.toString() }</td>
                                        <td><button className="btn btn-warning" 
                                            onClick={ () => deleteTodo(todo.id) }>
                                            Delete</button></td>
                                    </tr>
                                )
                            )
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}