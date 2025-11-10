import { useEffect, useState } from "react"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../repositories/firebase/config"
import { useNavigate } from "react-router"
import { LogoutButton } from "./LogOut";




export const CitaList = () => {
  const navigate = useNavigate();
  const [citas, setcitas] = useState([]);

  useEffect(() => {
    const fetchCitas = async () => {
      try 
      {
        const query = await getDocs(collection(db,'citas'));
        const citasData = query.docs.map(doc => ({
          id: doc.id, ...doc.data()
        }));
        setcitas(citasData);
      }
      catch(error) {
        console.log("Error al obtener las citas", error);
      }

    };
    fetchCitas();
  }, [])

  return (
    <div>
      <h2>Lista de citas</h2>
      {citas.length === 0 ? (
        <p>No hay citas registradas.</p>
      ) : (
        <ul>
          {citas.map(cita => (
            <li key={cita.id}>
              <strong>{cita.nombre}</strong> - {cita.fecha} a las {cita.hora}
              <br />
              Síntomas: {cita.sintomas}
            </li>
          ))}
        </ul>
      )}
      <button onClick={() => navigate("/citaform")}>Crear otra cita</button>

<LogoutButton />
    </div>
  )
}
