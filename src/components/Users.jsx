import React, { use, useState } from "react";

const Users = ({ userPromise }) => {
  const initialUsers = use(userPromise);
  const [users, setUsers] = useState(initialUsers);

  const handleAddUser = (event) => {
    event.preventDefault();
    const name = event.target.name.value;
    const email = event.target.email.value;
    console.log(name, email);

    const newUser = { name, email };

    // client to server
    fetch("http://localhost:3000/users", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log(data);
        const newUsers = [...users, data];
        setUsers(newUsers);
        event.target.reset();
      });
  };

  return (
    <>
      <div>
        <div>
          <h2>Add a user</h2>
          <form onSubmit={handleAddUser}>
            <input type="text" name="name" id="" placeholder="Enter name" />
            <br />
            <input type="email" name="email" id="" placeholder="Enter email" />
            <br />
            <button>Add</button>
          </form>
        </div>
        {users.map((user) => (
          <>
            <div key={user.id}>
              <p>{user.name}</p>
              <p
                style={{
                  fontStyle: "italic",
                  color: "teal",
                }}
              >
                {user.email}
              </p>
            </div>
          </>
        ))}
      </div>
    </>
  );
};

export default Users;
