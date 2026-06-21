"use client";

import { useState } from "react";

export default function Home() {
  const [catatan, setCatatan] = useState("");
  const [daftarCatatan, setDaftarCatatan] = useState<string[]>([]);

  function tambahCatatan() {
    setDaftarCatatan([...daftarCatatan, catatan]);
    setCatatan("");
  }

  return (
    <main style={{ padding: "20px" }}>
      <h1>Catatan Sederhana</h1>

      <input
        type="text"
        value={catatan}
        onChange={(e) => setCatatan(e.target.value)}
        placeholder="Tulis catatan..."
      />
      <button onClick={tambahCatatan}>Tambah</button>

      <ul>
        {daftarCatatan.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
