import axios from 'axios'

const apiClient = axios.create (
    {
        baseURL: 'http://localhost:8080/'
    }
)

export const retrieveAllTodosForUsername
    = (userName) => apiClient.get(`/users/${userName}/todos`)

export const deleteTodoById
    = (userName, id) => apiClient.delete(`/users/${userName}/todos/${id}`)

export const retrieveTodoApi
    = (userName, id) => apiClient.get(`/users/${userName}/todos/${id}`)

export const updateTodoApi
    = (username, id, todo) => apiClient.put(`/users/${username}/todos/${id}`, todo)

export const createTodoApi
    = (username,  todo) => apiClient.post(`/users/${username}/todos`, todo)