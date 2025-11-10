
import { addDoc, collection } from "firebase/firestore";
import { db } from "../repositories/firebase/config";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { LogoutButton } from "./LogOut";



/* Formulario para validar que el usuario digite bien en el formulario antes de enviar */
const shema = yup.object({
  nombre: yup.string().required("Agregue su nombre"),
  fecha: yup.string().required("Ingrese la fecha"),
  hora: yup.string().required("Agregue la hora"),
  sintomas: yup.string().required("Explique brevemente sus sintomas")
})

/* Componente para enviar y guardar los datos del formulario en la base de datos de firebase */
export const CitaForm = () => {
  const navigate = useNavigate();
  const {register,handleSubmit, formState: {errors}} = useForm({
    resolver: yupResolver(shema)
  })

const onSubmit = async (data) => {
  try {
    await addDoc(collection(db,'citas'),data);
    console.log("cita registrada")
    navigate("/citalist");
  }
  catch (error) {
    console.log("error al guardar la cita", error)
  }

  
}

      



  return (
    <div>
    <section className="cita-form-container">
  <form onSubmit={handleSubmit(onSubmit)}>
    <label htmlFor="nombre">Nombre</label>
    <input id="nombre" {...register("nombre")} placeholder="Nombre" />
    {errors.nombre && <p className="text-danger">{errors.nombre.message}</p>}

    <label htmlFor="fecha">Fecha</label>
    <input id="fecha" {...register("fecha")} placeholder="YYYY-MM-DD" />
    {errors.fecha && <p className="text-danger">{errors.fecha.message}</p>}

    <label htmlFor="hora">Hora</label>
    <input id="hora" {...register("hora")} placeholder="HH:MM" />
    {errors.hora && <p className="text-danger">{errors.hora.message}</p>}

    <label htmlFor="sintomas">Síntomas</label>
    <input id="sintomas" {...register("sintomas")} placeholder="Describe tus síntomas" />
    {errors.sintomas && <p className="text-danger">{errors.sintomas.message}</p>}

    <button type="submit" className="cita-button" >Enviar</button>
  </form>
    <button type="button" className="cita-button" onClick={() => navigate("/citalist")}>Cita list</button>
</section>
<LogoutButton />
</div>
  )

}
