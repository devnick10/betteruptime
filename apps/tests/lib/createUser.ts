import axios from "axios"
import { BACKEND_URL } from "../config"

export const createUser = async () => {
    const RANDOM_USERNAME = Math.random().toString();

    await axios.post(`${BACKEND_URL}/users/signup`, {
        email: `${RANDOM_USERNAME}@gmail.com`,
        password: "1234"
    })

    const signinResponse = await axios.post(`${BACKEND_URL}/users/signin`, {
        email: `${RANDOM_USERNAME}@gmail.com`,
        password: "1234"
    })
    return { token: signinResponse.data.token };
}