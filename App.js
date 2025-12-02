import { useState, useEffect } from "react";

export default function App() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);

  const loadUsers = async () => {
    const res = await fetch(`https://dummyjson.com/users?skip=${page * 10}&limit=10`);
    const data = await res.json();
    setUsers(data.users);
  };

  useEffect(() => { loadUsers(); }, [page]);

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h2>User List</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, 220px)", gap: 20 }}>
        {users.map(u => (
          <div key={u.id} style={{
            padding: 15, border: "1px solid #ddd", borderRadius: 12,
            textAlign: "center", boxShadow: "0 2px 5px #eee"
          }}>
            <img src={u.image} alt="" style={{ width: 80, height: 80, borderRadius: "50%" }} />
            <h3 style={{ margin: "10px 0 5px" }}>{u.firstName}</h3>
            <p style={{ margin: 0, fontSize: 14, color: "#555" }}>{u.email}</p>
            <button
              onClick={() => setUsers(users.filter(x => x.id !== u.id))}
              style={{ marginTop: 10, padding: "5px 10px", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
        <button onClick={() => setPage(page + 1)} style={{ marginLeft: 10 }}>Next</button>
      </div>
    </div>
  );
}

