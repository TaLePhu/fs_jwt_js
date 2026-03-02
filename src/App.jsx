import axios from "axios";
import { useEffect } from "react";

function App() {

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/v1/api/`);
        console.log(response.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    
    fetchData();

  }, [])

  return (
    <>
        helo world
    </>
  )
}

export default App
