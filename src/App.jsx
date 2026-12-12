import { useEffect, useState } from "react";
import ComentsList from "./ComentsList";

export default function App() {
  const [coments, setComents] = useState([]);

  const getUsers = async () => {
    try {
      const response = await fetch("https://dummyjson.com/comments");
      const data = await response.json();
      console.log("Полученные данные:", data);
      setComents(data.comments);
    } catch (err) {
      console.error("Ошибкa при получении данных:", err);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);
  return (
    <div>
       <div>
      <ComentsList coments={coments} />
    </div>
    </div>
  )
}
