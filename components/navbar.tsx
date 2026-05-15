"use client"

import Link from "next/link"
import { Brain, Menu, X, LogOut, CircleUser } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)

  // Simple local check for demo
  useEffect(() => {
    const token = localStorage.getItem('neurascan_auth_token')
    if (token) {
      try {
        const payload = JSON.parse(atob(token))
        setIsAuthenticated(true)
        setUserEmail(payload.email)
      } catch {
        // invalid token
      }
    }
  }, [])

  const logout = () => {
    localStorage.removeItem('neurascan_auth_token')
    setIsAuthenticated(false)
    setUserEmail(null)
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Brain className="h-8 w-8 text-primary transition-all duration-300 group-hover:text-accent" />
              <div className="absolute inset-0 blur-lg bg-primary/30 group-hover:bg-accent/30 transition-all duration-300" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              <span className="gradient-text">Neura</span>
              <span className="text-foreground">Scan</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Home
            </Link>
            <Link 
              href="/scan" 
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Scan
            </Link>
            {isAuthenticated ? (
              <>
                <Button variant="ghost" onClick={logout} className="text-sm hover:bg-accent hover:text-accent-foreground transition-colors">
                  <LogOut className="h-4 w-4 mr-1" />
                  Logout
                </Button>
                <div className="text-sm text-muted-foreground flex items-center gap-1 max-w-xs truncate">
                  <CircleUser className="h-4 w-4" />
                  {userEmail || 'User'}
                </div>
              </>
            ) : (
              <>
                <Link 
                  href="/login" 
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Login
                </Link>
                <Button asChild className="glow-blue hover:glow-purple transition-all duration-300">
                  <Link href="/login">Sign In</Link>
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border/50 py-4 space-y-3">
            <Link 
              href="/" 
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/scan" 
              className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
              onClick={() => setIsOpen(false)}
            >
              Scan
            </Link>
            {isAuthenticated ? (
              <Button 
                variant="ghost" 
                onClick={() => {
                  logout()
                  setIsOpen(false)
                }} 
                className="w-full justify-start text-sm"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            ) : (
              <Link 
                href="/login" 
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
                onClick={() => setIsOpen(false)}
              >
                Login
              </Link>
            )}
            {isAuthenticated ? (
              <div className="block text-xs text-muted-foreground py-2 px-4 bg-accent/20 rounded-md truncate">
                <CircleUser className="h-3 w-3 inline mr-1" />
                {userEmail || 'User'}
              </div>
            ) : (
              <Button asChild className="w-full glow-blue">
                <Link href="/login" onClick={() => setIsOpen(false)}>Sign In</Link>
              </Button>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
