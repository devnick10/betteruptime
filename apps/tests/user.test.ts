import { describe, it, expect } from "bun:test"
import axios from "axios";
import { BACKEND_URL } from "./config";

const RANDOM_USERNAME = Math.random().toString();

describe("Signup endpoints", () => {
    it("insnt able to signup if body is empty", async () => {
        try {
            await axios.post(`${BACKEND_URL}/users/signup`, {
            })
            expect(false, "user signup when it shoudn't")
        } catch (error) {
        }
    })
    it("insnt able to signup if email is incorrect and password not pass", async () => {
        try {
            await axios.post(`${BACKEND_URL}/users/signup`, {
                email: RANDOM_USERNAME
            })
            expect(false, "user signup when it shoudn't")
        } catch (error) {
        }
    })
    it("user able to signup if email and password pass in body", async () => {
        const res = await axios.post(`${BACKEND_URL}/users/signup`, {
            email: `${RANDOM_USERNAME}@gmail.com`,
            password: "1234"
        })
        expect(res.status, "signup success").toBe(201);
        expect(res.data.token).toBeDefined();
    })
})
describe("Signin endpoints", () => {
    it("insnt able to signin if body is empty", async () => {
        try {
            await axios.post(`${BACKEND_URL}/users/signin`, {
            })
            expect(false, "user signup when it shoudn't")
        } catch (error) {
        }
    })
    it("insnt able to signin if password not pass in body", async () => {
        try {
            await axios.post(`${BACKEND_URL}/users/signin`, {
                email: `${RANDOM_USERNAME}@gmail.com`
            })
            expect(false, "user signup when it shoudn't")
        } catch (error) {
        }
    })
    it("user able to signin if email and password pass in body", async () => {
        const res = await axios.post(`${BACKEND_URL}/users/signin`, {
            email:`${RANDOM_USERNAME}@gmail.com`,
            password: "1234"
        })
        expect(res.status, "signin success").toBe(200);
        expect(res.data.token).toBeDefined();
    })
})

