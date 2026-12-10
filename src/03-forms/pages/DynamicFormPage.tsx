import { Formik, Form } from "formik";
import * as Yup from "yup";

import { MySelect, MyTextInput } from "../components";

import formJson from "../data/custom-form.json";
const initialValues: { [key: string]: any } = {};
const requiredFields: { [key: string]: any } = {}

for (const input of formJson) {
    initialValues[ input.name ] = input.value;

    if ( !input.validations ) continue;

    let schema = Yup.string()

    for (const rule of input.validations ) {
        if ( rule.type === 'required' ) {
            schema = schema.required('Este campo es requerido');
        }

        if ( rule.type === 'minLength' ) {
            schema = schema.min( (rule as any).value || 2, `Mínimo de ${ (rule as any).value || 2 } caracteres`);
        }

        if ( rule.type === 'email' ) {
            schema = schema.email( `Revise el formato del email`);
        }

        // ... otras reglas
    }

    requiredFields[input.name] = schema;
}

const validationSchema = Yup.object({ ...requiredFields });

export function DynamicFormPage() {
  return (
    <div>

      <Formik
        initialValues={initialValues}
        onSubmit={(values) => {
          console.log(values)
        }}
        validationSchema={validationSchema}
      >
        {(_formik) => (
          <Form>
            {formJson.map(field => {

              if (field.type === "input" || field.type === "password" || field.type === "email") {
                return (
                  <MyTextInput
                    key={field.name}
                    label={field.label}
                    name={field.name}
                    placeholder={field.placeholder}
                    type={field.type as any}
                  />
                )
              }
              else if (field.type === "select") {
                return (
                  <MySelect
                    key={field.name}
                    name={field.name}
                    label={field.label}
                  >
                    <option value=""> Select an option </option>
                    {field.options?.map(({ id, label }) => (
                      <option key={id} value={id}> { label } </option>
                    ))}
                  </MySelect>
                )
              }

            }) }

            <button type="submit">Submit</button>
          </Form>
        )}
      </Formik>
    </div>
  )
}
