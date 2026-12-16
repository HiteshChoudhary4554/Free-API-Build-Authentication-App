import { useEffect, useState } from "react";
import serviceMethod from "../service.js";

function ViewProfile() {
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const user = await serviceMethod.getCurrentUser();
      if (user) {
        setUser(user);
      } else {
        setError("Something went wrong while when get current user..");
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  return loading ? (
    <div>Loading....</div>
  ) : user ? (
    <div>
      {user.avatar?.url && (
        <img src={user.avatar.url} alt={`${user.username}'s avatar`} />
      )}
      <h3>{user.username}</h3>
      <p>{user.email}</p>
      <p>{user.role}</p>
      <p>Email verified: {user.isEmailVerified ? "Yes" : "No"}</p>
      <p>Login type: {user.loginType}</p>
      <p>Created: {user.createdAt}</p>
      <p>Updated: {user.updatedAt}</p>
      <p>User ID: {user._id}</p>
    </div>
  ) : (
    <div>
      No user data available. <p>{error}</p>
    </div>
  );
}

export default ViewProfile;
