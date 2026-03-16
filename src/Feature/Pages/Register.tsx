import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { GetbyId, Registerlibrary, UpdateLibrary } from "../../Services/LibraryServices";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export interface Fr{
   name: string,
    email: string,
    password: string,
    mobileNumber: number,
    role: string
}

const Register = () => {
  const {id}= useParams()
const nav = useNavigate()
 const [formData,setFormData] = useState<Fr>({
  name:"",
  email:"",
  password:"",
  mobileNumber:0,
  role:""
})

  useEffect(()=>{
    if(id){
    GetId(Number(id))
    }
  },[])
    const GetId = async(id:number)=>{
      try{
       const res=  await GetbyId(id)
        setFormData(res);
      }
      catch(err)
      {
        console.log(err);
        
      }
    }


  const onSubmit = async (values:Fr,) => {
    if(id)
    {
      try {
        await UpdateLibrary(Number(id),values)
        nav('/dashborad')
      }
      catch(err)
      {
        console.log("Error :",err);
        
      }
    }
    else{
    try{
       await Registerlibrary(values)
      console.log(values);
      nav('/dashborad')
    }
    catch(err)
    {
      console.log(err);
      
    }
  }
  };

  const ValidateSchema = Yup.object({
    name: Yup.string().required("Name is Required"),
    email: Yup.string().email("Invalid Email").required("Email is Required"),
    password: Yup.string().required("Password is Required"),
    mobileNumber: Yup.string().required("Mobile Number is Required"),
    role: Yup.string().required("Role is Required")
  });

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card shadow p-4" style={{ width: "450px" }}>
        <h3 className="text-center mb-3">Register</h3>

        <Formik
          initialValues={formData}
          onSubmit={onSubmit}
          validationSchema={ValidateSchema}
          enableReinitialize
        >
          <Form>

            <div className="mb-3">
              <label className="form-label">Name</label>
              <Field
                name="name"
                type="text"
                placeholder="Enter Name"
                className="form-control"
              />
              <ErrorMessage name="name" component="div" className="text-danger"/>
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <Field
                name="email"
                type="email"
                placeholder="Enter Email"
                className="form-control"
              />
              <ErrorMessage name="email" component="div" className="text-danger"/>
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <Field
                name="password"
                type="password"
                placeholder="Enter Password"
                className="form-control"
              />
              <ErrorMessage name="password" component="div" className="text-danger"/>
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <Field
                name="mobileNumber"
                type="text"
                placeholder="Enter Mobile Number"
                className="form-control"
              />
              <ErrorMessage name="mobileNumber" component="div" className="text-danger"/>
            </div>

            <div className="mb-3">
              <label className="form-label">Role</label>
              <Field as="select" name="role" className="form-control">
                <option value="">Select Role</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </Field>
              <ErrorMessage name="role" component="div" className="text-danger"/>
            </div>

            <button type="submit" className="btn btn-success w-100">
              {id ? "Update" : "Register"}
            </button>

          </Form>
        </Formik>
      </div>
    </div>
  );
};

export default Register;