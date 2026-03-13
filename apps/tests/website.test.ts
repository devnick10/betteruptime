import { describe, it, expect, beforeAll } from "bun:test"
import axios from "axios";
import { BACKEND_URL } from "./config";
import { createUser } from "./lib/createUser";

let authToken;
beforeAll(async () => {
    const { token } = await createUser()
    authToken = token;
})
describe("Website gets created", () => {
    it("website not created if url is not present", async () => {
        try {
            await axios.post(`${BACKEND_URL}/websites`, {}, {
                headers: {
                    Authorization: `Bearer ${authToken!}`
                }
            })
            expect(false, "Website created when it shoudn't")
        } catch (error) {
        }
    })

    it("website is created if url is present", async () => {
        const res = await axios.post(`${BACKEND_URL}/websites`, {
            url: "https://google.com"
        }, {
            headers: {
                Authorization: `Bearer ${authToken!}`
            }
        })
        expect(res.status, "Website created").toBe(201);
    })
})

describe("Gets user websites ", () => {
    it("get websites", async () => {
        const res = await axios.get(`${BACKEND_URL}/websites`, {
            headers: {
                Authorization: `Bearer ${authToken!}`
            }
        })
        expect(res.status, "Websites fechted.").toBe(200);
    })

    it("Website not fetched if id is wrong", async () => {
        const res = await axios.get(`${BACKEND_URL}/websites/status/dummyId`, {
            headers: {
                Authorization: `Bearer ${authToken!}`
            },
            validateStatus: () => true // it's return respone with 404 status defalut behavior is throw error
        })
        expect(res.status).toBe(404);
    })
})

