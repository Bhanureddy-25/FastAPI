import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import { useState } from "react";
function App() {
  const [user, setUser] = useState(null);
  function handleLogout() {
    setUser(null);
  }
   return(
    <>
     <Navbar user={user} onLogout={handleLogout} />
<main>
  <AppRoutes user={user} setUser={setUser} />
</main>
</>
   );
}
export default App;
