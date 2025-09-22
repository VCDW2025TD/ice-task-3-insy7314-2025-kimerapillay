import { useEffect, useState } from "react";
import API from "../services/api";

export default function DashboardPage() {
  const [data, setData] = useState({ loading: true, text: "" });

  useEffect(() => {
    let mounted = true;
    API.get("/protected")
      .then((res) => {
        if (!mounted) return;
        setData({ loading: false, text: res.data?.message || "Protected data loaded" });
      })
      .catch(() => {
        if (!mounted) return;
        setData({ loading: false, text: "Failed to load protected data" });
      });
    return () => { mounted = false; };
  }, []);

  return (
    <div className="card">
      <h1>Dashboard</h1>
      <p>{data.loading ? "Loading..." : data.text}</p>
    </div>
  );
}
