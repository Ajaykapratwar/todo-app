import { useParams, Link } from 'react-router-dom'
import { useState } from 'react'
import { useAuth } from "./security/AuthContext"
import axios from 'axios'
import { retrieveHelloWorldBean, reterieveHelloWorldPathVariable } from './api/HelloWorldApiService'

export default function WelcomeComponent() {
    const { userName } = useParams()

    const [message, setMessage] = useState(null)

    const authContext = useAuth()

    const username = authContext.username

    function callHelloWorldRestApi() {
        console.log('called')

        // axios.get('http://localhost:8080/hello-world')
        //     .then (
        //         (response) => successfulResponse(response)
        //     )
        //     .catch (
        //         (error) => errorResponse(error)
        //     )
        //     .finally (
        //         () => console.log('cleanup')
        //     )
        
        // retrieveHelloWorldBean()
        //     .then (
        //         (response) => successfulResponse(response)
        //     )
        //     .catch (
        //         (error) => errorResponse(error)
        //     )
        //     .finally (
        //         () => console.log('cleanup')
        //     )

        reterieveHelloWorldPathVariable('Ajay', authContext.token)
            .then (
                (response) => successfulResponse(response)
            )
            .catch (
                (error) => errorResponse(error)
            )
            .finally (
                () => console.log('cleanup')
            )
    }

    function successfulResponse(response) {
        console.log(response)
        // setMessage(response.data)
        setMessage(response.data.message )
    }

    function errorResponse(error) {
        console.log(error)
    }

    return (
        <div>
            <h1>Welcome to the {username}</h1>
            <div className="WelcomeComponent">
                Manage Your Todos here - <Link to="/todos">Go Here</Link>
            </div>
            <div>
                <button className='btn btn-success' onClick={callHelloWorldRestApi}>
                    Call Hello World</button>
            </div>
            <div className='text-info'>{message}</div>
        </div>
    )
}