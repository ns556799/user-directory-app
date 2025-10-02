import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchUsers } from "../store/usersSlice";

export const UserList = () => {
  const dispatch = useAppDispatch();
  const {
    data: users,
    loading,
    error,
  } = useAppSelector((state) => state.users);

  useEffect(() => {
    if (loading === "idle") {
      dispatch(fetchUsers());
    }
  }, [loading, dispatch]);

  if (loading === "pending") {
    return <div>Loading users ...</div>;
  }

  if (loading === "failed") {
    return <div>Error ${error} ...</div>;
  }

  return (
    <div>
      <h1>User Directory</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} (@{user.username})
          </li>
        ))}
      </ul>
    </div>
  );
};
