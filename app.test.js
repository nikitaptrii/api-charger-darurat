const request = require("supertest");
const app = require("./app");

describe("API Charger Darurat", () => {
  test("GET / harus berhasil", async () => {
    const res = await request(app).get("/");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("POST /chargers harus bisa tambah data", async () => {
    const res = await request(app).post("/chargers").send({
      borrowerName: "Niki",
      chargerType: "USB-C",
      brand: "Anker",
      room: "Lab 1",
      status: "available"
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.borrowerName).toBe("Niki");
  });

  test("GET /chargers harus berhasil", async () => {
    const res = await request(app).get("/chargers");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  test("GET /chargers/:id harus berhasil", async () => {
    const res = await request(app).get("/chargers/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("PUT /chargers/:id harus berhasil update data", async () => {
    const res = await request(app).put("/chargers/1").send({
      status: "borrowed"
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe("borrowed");
  });

  test("DELETE /chargers/:id harus berhasil hapus data", async () => {
    const res = await request(app).delete("/chargers/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  test("GET /chargers/999 harus 404", async () => {
    const res = await request(app).get("/chargers/999");
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });
});