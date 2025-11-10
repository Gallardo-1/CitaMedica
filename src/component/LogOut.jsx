import { signOut } from "firebase/auth";
import { auth } from "../repositories/firebase/config";
import { useNavigate } from "react-router-dom";


// Componente para cerrar sesión del usuario
export const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      console.log("Sesión cerrada");
      navigate("/"); 
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    }
  };

  return (
    <button className="btn btn-danger" onClick={handleLogout}>
      Cerrar sesión
    </button>
  );
};

