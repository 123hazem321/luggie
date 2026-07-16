import axios, { AxiosError } from 'axios';

const api = axios.create({
    baseURL : '/api',
    headers : {
        "Content-Type" : "application/json",
    },
    timeout : 5000
})
// api.interceptors.response.use((response) => response,
//     (error: AxiosError) => {
//         if(error.response?.status === 401){
//            window.location.replace("/login");
//         }
//         return Promise.reject(error);
//     }
// )

export default api