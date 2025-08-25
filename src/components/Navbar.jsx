import React from 'react'

import {Link,useNavigate} from 'react-router-dom'
 const Navbar = () => {

    const navigate=useNavigate();
    const handleLogout=()=>{
        localStorage.removeItem('user')
        navigate('/login')
    }
  return (
    <nav className='navbar-expand-lg navbar-dark bg-primary'>
        <div className='container-fluid'>
            <Link className='navbar-brand fw-bold' to='/'>
            Course Management
            </Link>
            <button className='navbar-toggle' type='button'
            data-bs-toggle='collapse' data-bs-target='#navbarNav'
            aria-controls='navbarNav' aria-expanded='false' aria-label='Toggle navigation'>
                <span className='navbar-toggle-icon'></span>
            </button>

           <div className='collapse navbar-collapse' id='navbarNav'>
            <ul className='navbar-nav ms-auto'>
                <li className='nav-item'>
                    <link className='nav-link' to='/login'>Login</link>
                </li>

                <li className='nav-item'>
                    <link className='nav-link' to='/register'>Register</link>
                </li>

                <li className='nav-item'>
                    <link className='nav-link' to='/dashboard'>Course List</link>
                </li>
                <li className='nav-item'>
                    <button className='btn btn-outline ms-2' onClick={handleLogout}>
                        Logout
                    </button>
                </li>
                

            </ul>
           </div>

        </div>
    </nav>
  )
}

export default Navbar