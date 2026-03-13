import { describe, it, expect } from "bun:test";
import request from "supertest";
import { BACKEND_URL } from "./config";

const RANDOM_USERNAME = Math.random().toString();

describe("Signup endpoints", () => {

    it("isn't able to signup if body is empty", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signup")
            .send({});

        expect(res.status).toBe(411);
    });

    it("isn't able to signup if email is incorrect and password not passed", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signup")
            .send({
                email: RANDOM_USERNAME
            });

        expect(res.status).toBe(411);
    });

    it("user able to signup if email and password pass in body", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signup")
            .send({
                email: `${RANDOM_USERNAME}@gmail.com`,
                password: "1234"
            });

        expect(res.status).toBe(201);
        expect(res.body.token).toBeDefined();
    });

});

describe("Signin endpoints", () => {

    it("isn't able to signin if body is empty", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signin")
            .send({});

        expect(res.status).toBe(411);
    });

    it("isn't able to signin if password not passed in body", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signin")
            .send({
                email: `${RANDOM_USERNAME}@gmail.com`
            });

        expect(res.status).toBe(411);
    });

    it("user able to signin if email and password pass in body", async () => {
        const res = await request(BACKEND_URL)
            .post("/users/signin")
            .send({
                email: `${RANDOM_USERNAME}@gmail.com`,
                password: "1234"
            });

        expect(res.status).toBe(200);
        expect(res.body.token).toBeDefined();
    });

});