import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from './security/AuthContext'

export default function LoginComponent() {

    const [userName, setUserName] = useState('ajay')

    const [password, setpassword] = useState()

    const [showFailedMessage, setFailedMessage] = useState(false)

    const navigate = useNavigate();

    const authContext = useAuth();

    function handleUserNameChange(event) {
        setUserName(event.target.value);
    }

    function handlePasswordChange(event) {
        setpassword(event.target.value);
    }

    async function handleSubmit() {
        if(await authContext.login(userName, password)) {
            navigate(`/welcome/${userName}`)
        }
        else {
            setFailedMessage(true)
        }
    }

    return (
        <div className="LoginComponent">
            <h1>Login Form</h1>
            <hr />
            <div className="LoginForm">
                <div>
                    <label for="username">User Name</label>
                    <input type="text" name="userName" id="username" value={userName} onChange={handleUserNameChange} required />
                    <br /><br />

                    <label for="password">Password</label>
                    <input type="password" name="password" id="password" value={password} onChange={handlePasswordChange} required />

                </div>
                <div>
                    <button type="button" name="login" onClick={handleSubmit}>Login</button>
                </div>
            </div>
            {showFailedMessage && <div className="errorMessage">Authentication Failed. Please check your credentials.</div>}
        </div>
    )
}