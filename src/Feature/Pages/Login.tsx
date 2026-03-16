import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { AuthContext } from "../Auth/AuthService";
import { useContext } from "react";
import { Postlibrary } from "../../Services/LibraryServices";
import { useNavigate } from "react-router-dom";

interface Frm{
email:string;
password:string;
}

const Login = () => {
  const Auth = useContext(AuthContext)
  const nav =useNavigate();
  const initialValues = {
    email: "",
    password: ""
  };

  const onSubmit = async(values:Frm) => {
    try{
   const data= await Postlibrary(values)
    const{token,role,id}=data
    Auth.login(token,role,id)
    console.log(token)
    nav('/dashborad')
    }
    catch(err)
    {
      console.log("Error :",err)
    }
  };

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid Email").required("Email is Required"),
    password: Yup.string().required("Password is Required")
  });

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow" style={{ width: "400px" }}>
        <h3 className="text-center mb-3">Login</h3>

        <Formik
          initialValues={initialValues}
          onSubmit={onSubmit}
          validationSchema={validationSchema}
        >
          <Form>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <Field
                name="email"
                type="email"
                placeholder="Enter Email"
                className="form-control"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-danger"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <Field
                name="password"
                type="password"
                placeholder="Enter Password"
                className="form-control"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-danger"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Login
            </button>
          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Login;