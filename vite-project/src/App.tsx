import { useState } from "react";

function App() {
  const [lat, setLat] = useState("");
  const [lon, setLon] = useState("");
  const [temp, setTemp] = useState(null);

  const getWeather = async () => {
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`

    const res = await fetch(url);
    console.log(res)
    const data = await res.json();
    console.log(data)

    setTemp(data.current_weather.temperature);
  }
  return (
    <div>
      <h1>天気アプリ</h1>

      <input
        type="text"
        placeholder="緯度"
        onChange={(e) => setLat(e.target.value)}
      />

      <input
        type="text"
        placeholder="経度"
        onChange={(e) => setLon(e.target.value)}
      />

      <button onClick={getWeather}>
        天気取得
      </button>


      {temp && <p>気温： {temp}℃</p>}
    </div>
  );
}

export default App
