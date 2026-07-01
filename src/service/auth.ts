import axios from "axios";

export const registerAuth = async<T>(formData: T): Promise<T>=>{
    const response = await axios.post("http://localhost:5000/api/register", formData);
    return response.data;
}

export const login = async<T>(formData: T): Promise<T>=>{
    const response = await axios.post("http://localhost:5000/api/login", formData);
    return response.data;
}