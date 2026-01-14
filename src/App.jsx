import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [apiResponse, setApiResponse] = useState([]);
  const [query, setQuery] = useState("");
  const [result, setResult] = useState([]);

  const fetchAPI = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products");
      setApiResponse(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchAPI();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    const filtered = apiResponse.filter((item) => {
      return item.title.toLowerCase().includes(value.toLowerCase());
    });
    setResult(filtered);
  };

  const dataToDisplay = query.length > 0 ? result : apiResponse;

  return (
    <>
      <div style={{ padding: "20px" }}>
        <input
          type="text"
          placeholder="Search products..."
          value={query}
          onChange={handleSearch}
        />
      </div>

      <div className="cards">
        {dataToDisplay.length > 0 ? (
          dataToDisplay.map((item) => (
            <div key={item.id} className="card">
                <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>${item.price}</p>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </>
  );
}

export default App;
