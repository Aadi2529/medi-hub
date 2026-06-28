import { useEffect } from "react";
import AppRoutes from "./routes/AppRoutes";
import { initializeStorage } from "./services/storageService";
import useAuth from "./hooks/useAuth"

function App() {

  useEffect(() => {
    initializeStorage();
  }, []);
  const {currentUser} = useAuth();
  console.log(currentUser)

  return <AppRoutes />;
}

export default App;