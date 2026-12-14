import { useState, useEffect } from "react";
import Header from "./components/Header";
import "./App.css";
import AddPerson from "./components/AddForm";
import { getPeople, addPerson, updatePerson, deletePerson } from "./api";
import PeopleList from "./components/PeopleList";
function App() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function loadPeople() {
      const { data, error } = await getPeople();
      console.log("Data:", data);
      console.log("Error:", error);
      if (error) {
        setError(error);
      } else {
        setPeople(data);
      }
      setLoading(false);
    }
    loadPeople();
  }, []);

  async function handleAdd(newPerson) {
    const { data, error } = await addPerson({
      Name: newPerson.name,
      ID_number: newPerson.id,
      Email: newPerson.email,
    });

    if (error) {
      setError(error);
      return false;
    }
    setPeople([...people, data]);
    setError(null);
    return true;
  }

  async function handleDelete(id) {
    const { error } = await deletePerson(id);
    if (error) {
      setError(error);
      return;
    }
    setPeople(people.filter((person) => person._id !== id));
    setError(null);
  }

  return (
    <>
      <div>
        <Header />
        <main>
          <AddPerson onAdd={handleAdd} />
          <div className="m-body">
            <PeopleList people={people} onDelete={handleDelete} />
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
