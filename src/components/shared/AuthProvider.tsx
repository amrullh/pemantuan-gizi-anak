'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface User {
    id: string
    email: string
    name: string
    role: 'parent' | 'admin'
}

interface AuthContextType {
    user: User | null
    loading: boolean
    login: (email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    register: (data: any) => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check if user is logged in (from localStorage or Firebase)
        const checkAuth = async () => {
            try {
                // Mock user for development
                const mockUser = {
                    id: '1',
                    email: 'ibu.budi@email.com',
                    name: 'Ibu Budi',
                    role: 'parent' as const
                }
                setUser(mockUser)
            } catch (error) {
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        checkAuth()
    }, [])

    const login = async (email: string, password: string) => {
        // TODO: Implement Firebase login
        console.log('Login:', email, password)
        const mockUser = {
            id: '1',
            email,
            name: 'Ibu Budi',
            role: 'parent' as const
        }
        setUser(mockUser)
    }

    const logout = async () => {
        // TODO: Implement Firebase logout
        setUser(null)
    }

    const register = async (data: any) => {
        // TODO: Implement Firebase registration
        console.log('Register:', data)
    }

    return (
        <AuthContext.Provider value={{ user, loading, login, logout, register }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}