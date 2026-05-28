import { useState } from "react";
import "./App.css";

function App() {
  const target = 30;

  const [santri, setSantri] = useState([
    {
      id: 1,
      nama: "Ahmad",
      hafalan: 10,
    },
    {
      id: 2,
      nama: "Zaid",
      hafalan: 5,
    },
    {
      id: 3,
      nama: "Emil",
      hafalan: 12,
    },
  ]);

  // tambah hafalan
  function tambahHafalan(id) {
    const updateSantri = santri.map((item) => {
      if (item.id === id && item.hafalan < target) {
        return {
          ...item,
          hafalan: item.hafalan + 1,
        };
      }

      return item;
    });

    setSantri(updateSantri);
  }

  // kurangi hafalan
  function kurangHafalan(id) {
    const updateSantri = santri.map((item) => {
      if (item.id === id && item.hafalan > 0) {
        return {
          ...item,
          hafalan: item.hafalan - 1,
        };
      }

      return item;
    });

    setSantri(updateSantri);
  }

  return (
    <div className="container">

      <h1>Penghitung Hafalan</h1>

      <div className="card-wrapper">

        {santri.map((item) => (
          <div className="card" key={item.id}>

            <h2>{item.nama}</h2>

            <h3>
              {item.hafalan} / {target} juz
            </h3>

            <div className="progress-box">
              <div
                className="progress"
                style={{
                  width: `${(item.hafalan / target) * 100}%`,
                }}
              ></div>
            </div>

            <div className="buttons">

              <button
                onClick={() => tambahHafalan(item.id)}
              >
                Tambah
              </button>

              <button
                onClick={() => kurangHafalan(item.id)}
              >
                Kurang
              </button>

            </div>

            {item.hafalan === target && (
              <p className="success">
                🎉 Hafalan selesai!
              </p>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default App;