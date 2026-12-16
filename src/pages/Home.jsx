import { useEffect, useState } from "react";
import serviceMethod from "../service";
import { useNavigate } from "@tanstack/react-router";

function Home() {
  const navigate = useNavigate();
  const [scientists, setScientists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await serviceMethod.researchPaper();
        setScientists(data);
        setLoading(false);
      } catch (error) {
        setError(
          error?.message ||
            "something went wrong while when fetching scientist data",
        );
      }
    }
    fetchData();
  }, []);

  async function ViewProfile() {
    await navigate({ to: "/profile" });
  }

  async function Logout() {
    await serviceMethod.logout();
    await navigate({ to: "/login" });
  }

  return loading ? (
    <div>Loading scientists...</div>
  ) : (
    <main>
      <button type="button" onClick={Logout}>
        Logout
      </button>
      <button type="button" onClick={ViewProfile}>
        View Profile
      </button>
      {error ? (
        <div>{error}</div>
      ) : (
        <ul>
          {scientists.map((scientist) => (
            <li key={scientist.pageid}>
              <h2>{scientist.title}</h2>
              <p dangerouslySetInnerHTML={{ __html: scientist.snippet }} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default Home;
