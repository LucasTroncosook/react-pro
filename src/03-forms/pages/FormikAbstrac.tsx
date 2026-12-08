import { Formik, Form } from "formik";
import * as Yup from "yup";

import { MyCheckbox, MySelect, MyTextInput } from "../components";

import "../styles/styles.css";

export const FormikAbstrac = () => {

  return (
    <div>
      <h1>Formik Abstrac</h1>
      <Formik
        initialValues={{
            firstName: "",
            lastName: "",
            email: "",
            terms: false,
            jobType: "",
          }}
        onSubmit={(_values) => {

        }}
        validationSchema={Yup.object({
            firstName: Yup.string().max(15, "Debe de tener 15 caracteres o menos").required("Requerido"),
            lastName: Yup.string().max(20, "Debe de tener 20 caracteres o menos").required("Requerido"),
            email: Yup.string().email("Debe ser un email valido").required("Requerido"),
            terms: Yup.boolean().oneOf([true], "Debe de aceptar las condiciones"),
            jobType: Yup.string().required("Requerido")
          })}
      >
        {(_formik) => (
          <Form >
            <MyTextInput
              label="First Name"
              name="firstName"
              placeholder="First Name"
            />

            <MyTextInput
              label="Last Name"
              name="lastName"
              placeholder="Last Name"
            />

            <MyTextInput
              label="Email"
              name="email"
              placeholder="Email"
              type="email"
            />

            <MySelect label="Job Type" name="jobType" >
              <option value="">Pick something</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="it-senior">It Senior</option>
              <option value="it-jn">It Junior</option>
            </MySelect>

            <MyCheckbox label="Terms and conditions" name="terms" />

            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  )
}
