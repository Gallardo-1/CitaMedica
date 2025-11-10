import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { createUserWithEmailAndPassword } from "firebase/auth";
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
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Las contraseñas no coinciden")
    .required("Confirme su contraseña"),
});

export const RegisterComponent = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  const navigate = useNavigate();
  const [authError, setAuthError] = useState("");

  const onSubmitForm = async (data) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      console.log("Usuario creado exitosamente");
      navigate("/citalist"); // Redirige al listado de citas
    } catch (error) {
      setAuthError("Error al registrar el usuario: " + error.message);
      console.error("Error de registro:", error.code, error.message);
    }
  };

  return (
    <section className="container mt-5">
      <h2 className="mb-4">Crear cuenta</h2>
      <form onSubmit={handleSubmit(onSubmitForm)} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Correo electrónico</label>
          <input id="email" type="email" className="form-control" {...register("email")} />
          {errors.email && <p className="text-danger">{errors.email.message}</p>}
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input id="password" type="password" className="form-control" {...register("password")} />
          {errors.password && <p className="text-danger">{errors.password.message}</p>}
        </div>

        <div className="mb-3">
          <label htmlFor="confirmPassword" className="form-label">Confirmar contraseña</label>
          <input id="confirmPassword" type="password" className="form-control" {...register("confirmPassword")} />
          {errors.confirmPassword && <p className="text-danger">{errors.confirmPassword.message}</p>}
        </div>

        {authError && <p className="text-danger">{authError}</p>}

        <button type="submit" className="btn btn-success w-100">Registrarse</button>
      </form>
      <button type="submit" className="btn btn-success w-100" onClick={() => navigate("/")}>Iniciar sesion</button>
    </section>
  );
};