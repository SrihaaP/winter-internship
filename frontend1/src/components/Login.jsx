
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

function Login() {
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    })

    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleLogin = async (e) => {
        e.preventDefault()

        try {
            setLoading(true)
            setMessage('')

            const response = await api.post('/auth/login', formData)

            sessionStorage.setItem('isLoggedIn', 'true')

            setMessage(response.data.msg)
            alert('Login successful')

            navigate('/task')

        } catch (error) {
            sessionStorage.removeItem('isLoggedIn')
            setMessage(error.response?.data?.msg || 'Login failed')
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className="w-full max-w-md shadow-lg mx-auto mt-10">
            <CardHeader>
                <CardTitle className="text-2xl text-center">
                    Welcome Back
                </CardTitle>
            </CardHeader>

            <CardContent>
                <form onSubmit={handleLogin} className="space-y-4">
                    <Input
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <Input
                        name="password"
                        type="password"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <Button type="submit" className="w-full" disabled={loading}>
                        {loading ? 'Logging in...' : 'Login'}
                    </Button>
                </form>

                {message && (
                    <p className="text-center text-sm mt-4">{message}</p>
                )}

                <p className="text-center text-sm mt-4">
                    Don't have an account?{' '}
                    <button
                        type="button"
                        onClick={() => navigate('/register')}
                        className="text-blue-600 font-semibold"
                    >
                        Register
                    </button>
                </p>
            </CardContent>
        </Card>
    )
}

export default Login
