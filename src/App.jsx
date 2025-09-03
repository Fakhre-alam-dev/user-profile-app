import { users } from "./data/users";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div>
      <h1>User Profiles</h1>
      {users.map((user) => (
        <ProfileCard key={user.id} user={user} />
      ))}
    </div>
  );
}
export default App;