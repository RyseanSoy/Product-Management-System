
/** @jest-environment node */
import { test, expect } from "@jest/globals";

test("homepage contains the Product Management System HTML", async () => {
    const response = await fetch("http://localhost:3000/");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch("Product Management System");
});

test("login page contains the login HTML", async () => {
    const response = await fetch("http://localhost:3000/login");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch("Login");
    expect(html).toMatch("Email");
    expect(html).toMatch("Password");
});

test("registration page contains the registration HTML", async () => {
    const response = await fetch("http://localhost:3000/register");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch("Register");
    expect(html).toMatch("ConfirmPassword");
});

test("products page contains the product list HTML", async () => {
    const response = await fetch("http://localhost:3000/products");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch("Products");
    expect(html).toMatch("Products List");
});

test("admin page contains the dashboard HTML", async () => {
    const response = await fetch("http://localhost:3000/Admin");
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch("Admin Dashboard");
});
