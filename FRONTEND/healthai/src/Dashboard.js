import { useEffect, useState } from "react";
import api from "./services/api";

export default function Dashboard() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api.get("/message")
      .then((res) => {
        setMessage(res.data.message);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  return (
    <div>
      <h1>Backend Response:</h1>
      <p>{message}</p>
    </div>
  );
}