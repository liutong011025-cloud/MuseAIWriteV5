"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

interface LoginPageProps {
  onLogin: (user: { username: string; role: 'teacher' | 'student'; noAi?: boolean }) => void
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      toast.error("Please enter both username and password")
      return
    }

    setIsLoading(true)
    try {
      const response = await fetch("/api/auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      const data = await response.json()

      if (data.success) {
        toast.success(`Welcome, ${data.user.username}!`)
        onLogin(data.user)
      } else {
        toast.error(data.error || "Login failed")
      }
    } catch (error) {
      console.error("Login error:", error)
      toast.error("Login failed, please try again")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden login-page" data-login-page>
      {/* 背景图片 - 左上部分 */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 w-full h-full bg-cover bg-no-repeat"
          style={{
            backgroundImage: 'url(/Background.png)',
            backgroundPosition: 'left top',
            backgroundSize: 'cover',
            filter: 'blur(8px) brightness(0.7)',
            transform: 'scale(1.1)',
          }}
        />
        {/* 渐变遮罩让背景更柔和，保证内容清晰 */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-indigo-800/40 to-pink-900/50" />
        {/* 额外的半透明遮罩 */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* 装饰性背景元素 - 降低透明度 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-20 left-10 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="max-w-md w-full relative z-10">
        <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-10 border-2 border-white/50 shadow-2xl">
          <div className="text-center mb-8">
            <div className="inline-block p-5 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-full mb-6 shadow-xl animate-pulse">
              <span className="text-5xl">✨</span>
            </div>
            <h1 className="text-5xl font-black mb-3 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent drop-shadow-lg">
              MuseAIWrite
            </h1>
            <p className="text-gray-700 font-semibold">Login to start your creative journey</p>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-bold mb-2 text-purple-700">Username</label>
              <Input
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleLogin()
                }}
                className="text-base py-3 border-2 border-purple-200 focus:border-purple-500 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-sm font-bold mb-2 text-pink-700">Password</label>
              <Input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleLogin()
                }}
                className="text-base py-3 border-2 border-pink-200 focus:border-pink-500 rounded-xl"
              />
            </div>

            <Button
              onClick={handleLogin}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 hover:from-purple-700 hover:via-pink-700 hover:to-orange-700 text-white border-0 shadow-xl py-6 text-lg font-bold disabled:opacity-50"
            >
              {isLoading ? "Logging in..." : "🚀 Login"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

