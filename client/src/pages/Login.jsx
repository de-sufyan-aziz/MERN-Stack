import React, { useState } from 'react'
import { FcGoogle } from 'react-icons/fc'

import { Link } from 'react-router-dom'

const Login = () => {

    const [gender, setGender] = useState("");
    const [date, setDate] = useState("");

    return (
        <div className='login'>
            <main>
                <h1 className="heading">Login</h1>
                <div>
                    <label >Gender</label>
                    <select value={gender} onChange={(e) => setGender(e.target.value)} name="" id="">
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>
                </div>

                <div>
                    <label >Date</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>

                <div>
                    <p>Already Signin</p>
                    <button> <FcGoogle />  <span>Signin with Google</span></button>
                </div>
            </main>
        </div>
    )
}

export default Login
