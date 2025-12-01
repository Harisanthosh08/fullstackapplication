import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate();

    const [name, setName] = useState("")
    const [rollo, setRollno] = useState("")
    const [email, setEmail] = useState("")
    const [phone_no, setPhone_no] = useState("")
    const [address, setAddress] = useState("")
    const [department, setDepartment] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")

    const api = process.env.REACT_APP_URL

    const handleSubmit = (e) => {
        e.preventDefault();

        const data = {
            name,
            password,
            rollo,
            email,
            phone_no,
            address,
            department
        };

        axios.post(`${api}data/`, data)
            .then((response) => {
                setMessage(response.data.message);

                setName("");
                setPassword("");
                setRollno("");
                setEmail("");
                setPhone_no("");
                setAddress("");
                setDepartment("");
            })
            .catch((error) => {
                setMessage(error.message);
            });
    };

    const goLogin = () => {
        navigate('/login');
    };

    return (
        <div>

            <style>{`
                form {
                    background: #ffffff;
                    padding: 25px;
                    border-radius: 10px;
                    width: 320px;
                    box-shadow: 0px 2px 10px rgba(0,0,0,0.2);
                }

                label {
                    font-weight: bold;
                    display: block;
                    margin-top: 10px;
                    text-align: left;
                }

                input, select {
                    width: 100%;
                    padding: 8px;
                    margin-top: 5px;
                    border: 1px solid #ddd;
                    border-radius: 5px;
                    font-size: 14px;
                }

                #button {
                    margin-top: 15px;
                    width: 100%;
                    padding: 10px;
                    border: none;
                    background: #007bff;
                    color: white;
                    border-radius: 5px;
                    font-size: 16px;
                    cursor: pointer;
                    font-weight: bold;
                }

                button:hover {
                    background: #0056b3;
                }

                h1 {
                    margin-bottom: 20px;
                    color:red;
                }
            `}</style>

            <center><h1>Register Form</h1></center>

            <center>
                <form onSubmit={handleSubmit}>

                    <label htmlFor='name'>Name</label>
                    <input
                        placeholder='Enter fullname'
                        id='name'
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label htmlFor='password'>Password</label>
                    <input
                        placeholder='Enter password'
                        id='password'
                        type='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <label htmlFor='rollno'>Roll No</label>
                    <input
                        placeholder='Enter roll no'
                        id='rollno'
                        type='number'
                        value={rollo}
                        onChange={(e) => setRollno(e.target.value)}
                        required
                    />

                    <label htmlFor='email'>Email</label>
                    <input
                        placeholder='Enter email'
                        id='email'
                        type='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label htmlFor='phoneno'>Phone No</label>
                    <input
                        placeholder='Enter phone no'
                        id='phoneno'
                        type='number'
                        value={phone_no}
                        onChange={(e) => setPhone_no(e.target.value)}
                        required
                    />

                    <label htmlFor='address'>Address</label>
                    <input
                        placeholder='Enter address'
                        id='address'
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                    />

                    <label htmlFor='department'>Department</label>
                    <select
                        id="department"
                        value={department}
                        onChange={(e) => setDepartment(e.target.value)}
                        required
                    >
                        <option value="">-- Select Department --</option>
                        <option value="CSE">CSE</option>
                        <option value="IT">IT</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="MECH">Mechanical</option>
                        <option value="CIVIL">Civil</option>
                    </select>

                    <button type="submit" id='register'>Register</button>
                    {message && <p>{message}</p>}

                </form>

                
                <button onClick={goLogin}>Login</button>

            </center>

        </div>
    );
};

export default Register;
