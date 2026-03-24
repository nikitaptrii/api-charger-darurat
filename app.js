const express = require("express");
const app = express();

app.use(express.json());

let chargers = [];

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Charger Darurat Kampus aktif"
  });
});

app.get("/chargers", (req, res) => {
  res.json({
    success: true,
    message: "Daftar charger berhasil diambil",
    data: chargers
  });
});

app.get("/chargers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const charger = chargers.find((item) => item.id === id);

  if (!charger) {
    return res.status(404).json({
      success: false,
      message: "Data charger tidak ditemukan"
    });
  }

  res.json({
    success: true,
    message: "Detail charger berhasil diambil",
    data: charger
  });
});

app.post("/chargers", (req, res) => {
  const { borrowerName, chargerType, brand, room, status } = req.body;

  if (!borrowerName || !chargerType || !brand || !room || !status) {
    return res.status(400).json({
      success: false,
      message: "Semua field wajib diisi"
    });
  }

  const newData = {
    id: chargers.length + 1,
    borrowerName,
    chargerType,
    brand,
    room,
    status
  };

  chargers.push(newData);

  res.status(201).json({
    success: true,
    message: "Data charger berhasil ditambahkan",
    data: newData
  });
});

app.put("/chargers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const charger = chargers.find((item) => item.id === id);

  if (!charger) {
    return res.status(404).json({
      success: false,
      message: "Data charger tidak ditemukan"
    });
  }

  const { borrowerName, chargerType, brand, room, status } = req.body;

  charger.borrowerName = borrowerName ?? charger.borrowerName;
  charger.chargerType = chargerType ?? charger.chargerType;
  charger.brand = brand ?? charger.brand;
  charger.room = room ?? charger.room;
  charger.status = status ?? charger.status;

  res.json({
    success: true,
    message: "Data charger berhasil diperbarui",
    data: charger
  });
});

app.delete("/chargers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = chargers.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Data charger tidak ditemukan"
    });
  }

  const deletedData = chargers.splice(index, 1);

  res.json({
    success: true,
    message: "Data charger berhasil dihapus",
    data: deletedData[0]
  });
});

if (require.main === module) {
  app.listen(3000, () => {
    console.log("Server jalan di port 3000");
  });
}

module.exports = app;