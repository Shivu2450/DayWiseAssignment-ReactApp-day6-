import React from "react";
import { useFormik } from "formik";
import * as Yup from'yup' 
const Registeration=()=>{

    const formik =useFormik({
        initialValues: {username:'', email:'', password: '', confirmpassword: ''},
        validationSchema:Yup({
            username:Yup.string().min(3,'At least 3 characters').required('Username is required'),
            email:Yup.string().email('Invalid email').required('Email is required'),
            password:Yup.string().min(6,'At least 6 characters').required('Password is required'),
            confirmPassword:Yup.string()
            .oneOf([Yup.ref('password'),null],'Password must match')
            .required('Confirm your password')
        }),
        onSubmit:(values)=>{
            alert('Registration Successful!'+JSON.stringify(values,null,2))
        }
    })
    return(
        
            <div className='container mt-4'>
            <h3>Registration</h3>
            <form onSubmit={formik.handleSubmit} className='card p-3 shadow-sm'>
                <div className='mb-3'>
                    <label>Email</label>
                    <input type="email" className={`form-control ${formik.touched.email && formik.errors.email
                    ?'is-invalid':''}`}
                    {...formik.getFieldProps('email')}/>
                    {formik.touched.email && formik.errors.email && (
                        <div className='invalid-feedback'>{formik.errors.email}</div>
                    )}
                </div>

                <div className='mb-3'>
                    <label>Password</label>
                    <input type="password" className={`form-control ${formik.touched.password && formik.errors.password
                    ?'is-invalid':''}`}
                    {...formik.getFieldProps('password')}/>
                    {formik.touched.password && formik.errors.password && (
                        <div className='invalid-feedback'>{formik.errors.password}</div>
                    )}
                </div>
                
                
                
                <div className='mb-3'>
                    <label> Confirm Password</label>
                    <input type="password" className={`form-control ${formik.touched.confirmpassword && formik.errors.confirmpassword
                    ?'is-invalid':''}`}
                    {...formik.getFieldProps('confirmpassword')}/>
                    {formik.touched.confirmpassword && formik.errors.confirmpassword && (
                        <div className='invalid-feedback'>{formik.errors.confirmpassword}</div>
                    )}
                </div>



                <button type='submit' className='btn btn-primary w-100'>Login</button>
            </form>
        </div>
        
    )
}
export default Registeration