import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../repositories/firebase/config";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

// Esquema de validación con Yup
const schema = yup.object({
  email: yup
    .string()
    .email("El email no es válido")
    .required("El email es obligatorio"),
  password: yup
    .string()
    .required("La contraseña es obligatoria")
    .min(6, "Debe tener al menos 6 caracteres"),
});

export const LoginComponent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");

  const onSubmitForm = async (data) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth,data.email,data.password);
      console.log("Usuario autenticado:", userCredential.user);
      navigate("/citaform"); // Redirige al listado de citas
    } catch (error) {
      setAuthError("Credenciales incorrectas o usuario no registrado.");
      console.error("Error de autenticación:", error.code, error.message);
    }
  };

  return (
    <section className="container mt-5">
      <h2 className="mb-4">Iniciar sesión</h2>
      <form onSubmit={handleSubmit(onSubmitForm)} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo electrónico</label>
          <input id="email" type="email" className="form-control" {...register("email")}/>
          {errors.email && (<p className="text-danger">{errors.email.message}</p>)}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input id="password" type="password" className="form-control" {...register("password")}/>
          {errors.password && ( <p className="text-danger">{errors.password.message}</p>)}
        </div>

        {authError && <p className="text-danger">{authError}</p>}

        <button type="submit" className="btn btn-primary w-100">
          Iniciar sesión
        </button>
      </form>
      <button type="submit" className="btn btn-primary w-100" onClick={() => navigate("/register") }>Crear Usuario</button>
    </section>
    
  );
};