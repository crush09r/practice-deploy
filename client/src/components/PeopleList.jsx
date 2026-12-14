import PersonCard from "./PersonCard";

export default function PeopleList({ people, onDelete }) {
  if (people.length === 0) {
    return <p>No one is here.</p>;
  }
  return (
    <div>
      <h3>People List</h3>
      {people.map((person) => (
        <PersonCard key={person._id} person={person} onDelete={onDelete} />
      ))}
    </div>
  );
}
