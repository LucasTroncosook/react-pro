import { Formik, Field, Form, ErrorMessage } from "formik";
import * as Yup from "yup";

import "../styles/styles.css";

export const FormikComponents = () => {

  return (
    <div>
      <h1>Formik Components</h1>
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
            <label htmlFor="firstName">First Name</label>
            <Field name="firstName" type="text" id="firstName" />
            <ErrorMessage name="firstName" component="span" />

            <label htmlFor="lastName">Last Name</label>
            <Field name="lastName" type="text" id="lastName" />
            <ErrorMessage name="lastName" component="span"/>

            <label htmlFor="email">Email Address</label>
            <Field name="email" type="email" id="email" />
            <ErrorMessage name="email" component="span"/>

            <label htmlFor="jobType">Job Type</label>
            <Field name="jobType" id="email" as="select" >
              <option value="">Pick something</option>
              <option value="developer">Developer</option>
              <option value="designer">Designer</option>
              <option value="it-senior">It Senior</option>
              <option value="it-jn">It Junior</option>
            </Field>
            <ErrorMessage name="jobType" component="span"/>

            <label htmlFor="terms">
              <Field name="terms" type="checkbox" id="terms" />
              Terms and conditions
            </label>
            <ErrorMessage name="terms" component="span" />

            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  )
}
