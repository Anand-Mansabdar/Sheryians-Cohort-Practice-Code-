const request = require("supertest");
const app = require("../app");

describe("GET /", () => {
  it("Should return 200 and hello world message", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("message", "Hello World");
  });
});

describe("POST /api/auth/register", () => {
  it("Should return a 201 with user data", async () => {
    const res = await request(app).post(`/api/auth/register`).send({
      username: "testuser",
      email: "anand@test.com",
      password: "test123",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("message", "User registered");
    expect(res.body).toHaveProperty("user");
    expect(res.body.user).toHaveProperty("username", "testuser");
    expect(res.body.user).toHaveProperty("email", "anand@test.com");
  });
});
