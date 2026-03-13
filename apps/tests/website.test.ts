import { describe, it, expect, beforeAll } from "bun:test";
import request from "supertest";
import { BACKEND_URL } from "./config";
import { createUser } from "./lib/createUser";

let authToken: string;

beforeAll(async () => {
    const { token } = await createUser();
    authToken = token;
});

describe("Website gets created", () => {

    it("website not created if url is not present", async () => {
        const res = await request(BACKEND_URL)
            .post("/websites")
            .set("Authorization", `Bearer ${authToken}`)
            .send({});

        expect(res.status).toBe(411);
    });

    it("website is created if url is present", async () => {
        const res = await request(BACKEND_URL)
            .post("/websites")
            .set("Authorization", `Bearer ${authToken}`)
            .send({
                url: "https://google.com"
            });

        expect(res.status).toBe(201);
    });

});

describe("Gets user websites", () => {

    it("get websites", async () => {
        const res = await request(BACKEND_URL)
            .get("/websites")
            .set("Authorization", `Bearer ${authToken}`);

        expect(res.status).toBe(200);
    });

    it("Website not fetched if id is wrong", async () => {
        const res = await request(BACKEND_URL)
            .get("/websites/status/dummyId")
            .set("Authorization", `Bearer ${authToken}`);

        expect(res.status).toBe(404);
    });

});