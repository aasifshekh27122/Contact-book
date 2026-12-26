import { useState, useEffect } from "react";

function App() {
  const [contact, setContact] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/contacts")
      .then((res) => res.json())
      .then((data) => setContact(data));
  }, []);

  const addContact = async () => {
    const res = await fetch("http://localhost:5000/contacts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone }),
    });

    const newContact = await res.json();
    setContact([...contact, newContact]);
    setName("");
    setPhone("");
  };

  const deleteContact = async (id) => {
    const res = await fetch(`http://localhost:5000/contacts/${id}`, {
      method: "Delete",
    });
    if (!res.ok) return;
    setContact(contact.filter((c) => c._id !== id));
  };

  return (
    <>
      <div className="box">
        <h1>Contact Book</h1>

        <div className="form">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Naam"
          />
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone number"
          />
          <button onClick={addContact}>Add contact</button>
        </div>

        {contact.map((c) => (
          <div className="contact" key={c._id}>
            <p>
              <strong>{c.name}</strong>
              <br />
              {c.phone}
            </p>
            <button onClick={() => deleteContact(c._id)}>Delete</button>
          </div>
        ))}
      </div>
      );
    </>
  );
}

export default App;
