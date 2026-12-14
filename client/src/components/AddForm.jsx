import { useState } from "react";

export default function AddPerson({ onAdd }) {
  const [name, setName] = useState("");
  const [id, setID] = useState("");
  const [email, setEmail] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const saved = await onAdd({ name, id: Number(id), email });
    if (saved === true) {
      setName("");
      setID("");
      setEmail("");
    }
  }

  return (
    <div>
      <h2>Add Person</h2>
      <section className="main">
        <form onSubmit={handleSubmit}>
          <label>
            Name:
            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </label>

          <label>
            ID number:
            <input
              type="number"
              placeholder="Enter ID number"
              value={id}
              onChange={(e) => setID(e.target.value)}
              required
            />
          </label>

          <label>
            Email:
            <input
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <button type="submit">Add Person</button>
        </form>
      </section>
    </div>
  );
}
