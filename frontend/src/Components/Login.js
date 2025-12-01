import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate();   // ✅ FIXED: correct placement + ()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  const api = process.env.REACT_APP_URL
  console.log("API:", api)

  const handleSubmit = (e) => {
    e.preventDefault()

    const data = { email, password }
    console.log(data)

    axios.post(`${api}log/`, data)
      .then((response) => {
        const msg = response.data.message

        if (msg === "Login Success") {
          navigate('/home', { state: { email } })
        }

        setMessage(response.data.message)
        setEmail("")
        setPassword("")
      })
      .catch((error) => {
        setMessage(error.message)
      })
  }

  return (
    <div>

      <style>
        {`
          :root{
            --card-bg: #ffffff;
            --accent: #2563eb;
            --shadow: rgba(0,0,0,0.12);
            --muted: #6b7280;
          }

          body {
            background: #f1f5f9;
            font-family: Arial, sans-serif;
          }

          .login-wrapper{
            max-width: 420px;
            margin: 80px auto;
            padding: 30px;
            border-radius: 12px;
            background: var(--card-bg);
            box-shadow: 0 10px 30px var(--shadow);
            border: 1px solid #e5e7eb;
          }

          h1{
            text-align: center;
            margin-bottom: 20px;
            font-size: 1.6rem;
          }

          label{
            display: block;
            font-size: 0.95rem;
            margin-bottom: 6px;
            margin-top: 12px;
            color: var(--muted);
          }

          input{
            width: 100%;
            padding: 12px;
            border-radius: 8px;
            border: 1px solid #d1d5db;
            outline: none;
            font-size: 1rem;
            box-sizing: border-box;
            transition: .15s ease;
          }

          input:focus{
            border-color: var(--accent);
            box-shadow: 0 0 6px rgba(37, 99, 235, 0.4);
          }

          button{
            width: 100%;
            padding: 12px;
            margin-top: 18px;
            background: var(--accent);
            border: none;
            color: white;
            font-size: 1.1rem;
            border-radius: 8px;
            cursor: pointer;
            transition: .15s ease;
            font-weight: bold;
          }

          button:hover{
            opacity: 0.92;
            transform: translateY(-2px);
          }

          p{
            margin-top: 14px;
            text-align: center;
            font-weight: 600;
            color: #374151;
          }
        `}
      </style>

      <div className="login-wrapper">
        <form onSubmit={handleSubmit}>
          <h1>LOGIN PAGE</h1>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type='email'
            placeholder='enter your email'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type='password'
            placeholder='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">SUBMIT</button>

          {message && <p>{message}</p>}
        </form>
      </div>

    </div>
  )
}

export default Login
