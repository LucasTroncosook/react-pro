import { useFormik } from "formik";
import * as Yup from "yup";

import "../styles/styles.css";

export const RegisterFormikPage = () => {
  const { handleSubmit, getFieldProps, errors, touched, resetForm } = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      repetPassword: "",
    },
    onSubmit: (values) => {
      console.log(values)
    },
    validationSchema: Yup.object({
      name: Yup.string()
            .min(2, "Debe contener como minimo 2 caracteres")
            .max(15, "Debe de contener menos de 15 caracteres")
            .required("Este campo es requerido"),
      email: Yup.string()
            .email("Debe de ser un email valido")
            .required("Este campo es requerido"),
      password: Yup.string().required("Este campo es requerido"),
      repetPassword: Yup.string()
            .oneOf([Yup.ref("password")], "Las contraseñas no coinciden")
            .required("Este campo es requerido")
    })
  })

  return (
    <div>
      <h1>Register Formik Page</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          {...getFieldProps("name")}
          className={errors.name && 'has-error'}

        />
        {errors.name && touched.name && <span>{ errors.name }</span>}

        <input
          type="email"
          placeholder="Email"
          {...getFieldProps("email")}
          className={errors.email && 'has-error'}
        />
        {errors.email && touched.email && <span>{ errors.email }</span>}

        <input
          type="password"
          placeholder="Password"
          {...getFieldProps("password")}
          className={errors.password && 'has-error'}
        />
        {errors.password && touched.password && <span>{ errors.password }</span>}

        <input
          type="password"
          placeholder="Repeat Password"
          {...getFieldProps("repetPassword")}
          className={errors.repetPassword && 'has-error'}
        />
        {errors.repetPassword && touched.repetPassword && <span>{ errors.repetPassword }</span>}

        <button type="submit">Create</button>

        <button onClick={() => resetForm()}>Reset</button>
      </form>
    </div>
  )
}
