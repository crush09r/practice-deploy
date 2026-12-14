export default function PersonCard({ person, onDelete }) {
  return (
    <div className="person">
      <h2>{person.Name}</h2>
      <p>ID Number: {person.ID_number}</p>
      <p>Email: {person.Email}</p>
      <button onClick={() => onDelete(person._id)}>Delete Person</button>
    </div>
  );
}
