import "../styles/styles.css";

import { useForm } from "../hooks";

export const RegisterPage = () => {
  const {
    name,
    email,
    password,
    repeatPassword,
    formData,
    isValidEmail,

    handleChange,
    resetForm,
  } = useForm({
    name: "",
    email: "",
    password: "",
    repeatPassword: "",
  });

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    console.log(formData);
  };

  return (
    <div>
      <h1>Register Page</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          name="name"
          value={name}
          onChange={handleChange}
          className={`${name.trim().length <= 0 && "has-error"}`}
        />
        {name.trim().length <= 0 && <span>Este campo es obligatorio</span>}

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={email}
          onChange={handleChange}
          className={`${!isValidEmail(email) && "has-error"}`}
        />
        {!isValidEmail(email) && <span>Este email es incorrecto</span>}

        <input
          type="password"
          placeholder="Password"
          name="password"
          value={password}
          onChange={handleChange}
        />
        {password.trim().length <= 0 && <span>Este campo es obligatorio</span>}
        {password.trim().length < 6 && password.trim().length > 0 && <span>Este campo tiene que tener más de 6 caracteres</span>}

        <input
          type="password"
          placeholder="Repeat Password"
          name="repeatPassword"
          value={repeatPassword}
          onChange={handleChange}
        />
        {repeatPassword.trim().length <= 0 && <span>Este campo es obligatorio</span>}
        {repeatPassword.trim().length > 0 && repeatPassword !== password && <span>Las contraseñas deben ser iguales</span>}

        <button type="submit">Create</button>

        <button onClick={resetForm}>Reset</button>
      </form>
    </div>
  )
}
