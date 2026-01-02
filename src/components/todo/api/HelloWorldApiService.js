import axios from 'axios'

// export function retrieveHelloWorldBean() {
//     return axios.get('http://localhost:8080/hello-world-bean')
// }

const apiClient = axios.create (
    {
        baseURL: 'http://localhost:8080/'
    }
)

export const retrieveHelloWorldBean
    = () => apiClient.get('/hello-world-bean')


//Response to preflight request doesn't pass access control check => Authorization header

export const reterieveHelloWorldPathVariable
    = (userName) => apiClient.get(`/hello-world/path-variable/${userName}`,{
        headers: {
            Authorization: 'Basic YWpheTpkdW1teQ=='
        }
    })