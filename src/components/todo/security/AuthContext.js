
// 1.create a context
import { createContext, useContext, useState } from "react";

export const AuthContext = createContext()

export const useAuth = () => useContext(AuthContext)

// 2.share the created context with other components

export default function AuthProvider({ children }) {

    //put some state in context
    const [number, setNumber] = useState(10)

    const [isAuthenticated, setAuthenticated] = useState(false)

    const [username, setUsername] = useState(null)

    function login(userName, password) {
        if(userName === 'ajay' && password === 'dummy') {
            setAuthenticated(true)
            return true
        }
        else {
            setAuthenticated(false)
            return false
        }
    }

    function logout() {
        setAuthenticated(false) 
    }

    return (
        <AuthContext.Provider value={ { number, isAuthenticated, login, logout, username } }>
            { children }
        </AuthContext.Provider>
    )
}

