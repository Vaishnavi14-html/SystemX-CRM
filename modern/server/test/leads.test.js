import test, { before, after } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import app from "../src/app.js";
import db from "../src/db.js";

before(() => db.prepare("DELETE FROM leads").run());
after(() => db.prepare("DELETE FROM leads").run());

test("creates and lists a lead", async () => {
  const created = await request(app).post("/api/leads").send({
    name: "Asha Kulkarni", email: "asha@example.com", company: "Northwind"
  });
  assert.equal(created.status, 201);
  assert.equal(created.body.status, "new");

  const listed = await request(app).get("/api/leads");
  assert.equal(listed.status, 200);
  assert.equal(listed.body.items.length, 1);
});

test("rejects invalid email", async () => {
  const response = await request(app).post("/api/leads").send({
    name: "Test User", email: "not-an-email"
  });
  assert.equal(response.status, 400);
});

test("updates a lead status", async () => {
  const created = await request(app).post("/api/leads").send({
    name: "Test User", email: "test@example.com"
  });
  const updated = await request(app).patch(`/api/leads/${created.body.id}`).send({ status: "qualified" });
  assert.equal(updated.status, 200);
  assert.equal(updated.body.status, "qualified");
});
