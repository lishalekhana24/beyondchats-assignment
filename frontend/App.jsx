import axios from "axios";
import { useEffect, useState } from "react";

export default function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/articles")
      .then(res => setArticles(res.data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>BeyondChats Articles</h1>
      {articles.map(a => (
        <div key={a._id} style={{ marginBottom: 20, padding: 20, border: "1px solid #ccc" }}>
          <h2>{a.title}</h2>
          <p><b>Original:</b><br />{a.content}</p>
          <p><b>Updated:</b><br />{a.updatedContent}</p>
        </div>
      ))}
    </div>
  );
}
