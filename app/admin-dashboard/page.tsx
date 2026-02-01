"use client"

import React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Plus, Trash2, Edit2, LogOut, Save, X, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ThemeSwitcher } from "@/components/theme-toggle"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { defaultProjects, type Project } from "@/lib/projects-data"

const ADMIN_PASSWORD = "billiondollar2026"

const categories = [
  "Logo Design",
  "Brand Identity",
  "Social Media",
  "Print Design",
  "UI Graphics",
  "Branding",
]

export default function AdminDashboard() {
  const router = useRouter()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [projects, setProjects] = useState<Project[]>([])
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isAddingNew, setIsAddingNew] = useState(false)
  const [newProject, setNewProject] = useState<Omit<Project, "id">>({
    title: "",
    description: "",
    category: "Logo Design",
    image: "",
  })

  useEffect(() => {
    // Check if already authenticated
    const auth = sessionStorage.getItem("bdl-admin-auth")
    if (auth === "true") {
      setIsAuthenticated(true)
      loadProjects()
    }
  }, [])

  const loadProjects = () => {
    const saved = localStorage.getItem("bdl-projects")
    if (saved) {
      try {
        setProjects(JSON.parse(saved))
      } catch {
        setProjects([])
      }
    }
  }

  const saveProjects = (newProjects: Project[]) => {
    localStorage.setItem("bdl-projects", JSON.stringify(newProjects))
    setProjects(newProjects)
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
      sessionStorage.setItem("bdl-admin-auth", "true")
      loadProjects()
      setError("")
    } else {
      setError("Invalid password")
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    sessionStorage.removeItem("bdl-admin-auth")
    setPassword("")
    router.push("/")
  }

  const handleAddProject = () => {
    if (!newProject.title || !newProject.description || !newProject.image) {
      return
    }
    const project: Project = {
      ...newProject,
      id: `custom-${Date.now()}`,
    }
    saveProjects([...projects, project])
    setNewProject({
      title: "",
      description: "",
      category: "Logo Design",
      image: "",
    })
    setIsAddingNew(false)
  }

  const handleUpdateProject = () => {
    if (!editingProject) return
    const updated = projects.map((p) =>
      p.id === editingProject.id ? editingProject : p
    )
    saveProjects(updated)
    setEditingProject(null)
  }

  const handleDeleteProject = (id: string) => {
    if (confirm("Are you sure you want to delete this project?")) {
      saveProjects(projects.filter((p) => p.id !== id))
    }
  }

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    isEditing: boolean
  ) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Convert to base64 for localStorage storage
    const reader = new FileReader()
    reader.onloadend = () => {
      const base64 = reader.result as string
      if (isEditing && editingProject) {
        setEditingProject({ ...editingProject, image: base64 })
      } else {
        setNewProject({ ...newProject, image: base64 })
      }
    }
    reader.readAsDataURL(file)
  }

  // Login Form
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background p-4">
        <div className="w-full max-w-md">
          <div className="bg-card border border-border rounded-2xl p-8">
            <div className="text-center mb-8">
              <h1 className="font-serif text-2xl font-bold">Admin Access</h1>
              <p className="text-muted-foreground mt-2 text-sm">
                Enter the admin password to continue
              </p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <p className="text-sm text-red-500">{error}</p>
              )}
              <Button
                type="submit"
                className="w-full bg-foreground text-background hover:bg-foreground/90"
              >
                Login
              </Button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // Admin Dashboard
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif text-xl font-bold">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Manage your portfolio projects
              </p>
            </div>
            <div className="flex items-center gap-4">
              <ThemeSwitcher />
              <Button variant="outline" onClick={handleLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Add Project Button */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-semibold">Projects ({projects.length})</h2>
            <Button
              onClick={() => setIsAddingNew(true)}
              className="bg-foreground text-background hover:bg-foreground/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Project
            </Button>
          </div>

          {/* Add New Project Form */}
          {isAddingNew && (
            <div className="bg-card border border-border rounded-xl p-6 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">New Project</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsAddingNew(false)}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    placeholder="Project title"
                    value={newProject.title}
                    onChange={(e) =>
                      setNewProject({ ...newProject, title: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea
                    placeholder="Project description"
                    value={newProject.description}
                    onChange={(e) =>
                      setNewProject({ ...newProject, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select
                    value={newProject.category}
                    onValueChange={(value) =>
                      setNewProject({ ...newProject, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Image</Label>
                  <div className="flex items-center gap-4">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleImageUpload(e, false)}
                      className="flex-1"
                    />
                    {newProject.image && (
                      <div className="relative w-16 h-16 rounded overflow-hidden">
                        <Image
                          src={newProject.image || "/placeholder.svg"}
                          alt="Preview"
                          fill
                          className="object-cover"
                        />
                      </div>
                    )}
                  </div>
                </div>
                <Button
                  onClick={handleAddProject}
                  className="w-full bg-foreground text-background hover:bg-foreground/90"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Project
                </Button>
              </div>
            </div>
          )}

          {/* Projects List */}
          {projects.length === 0 ? (
            <div className="text-center py-16 bg-card border border-border rounded-xl">
              <p className="text-muted-foreground">
                No custom projects yet. Add your first project!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {projects.map((project) => (
                <div
                  key={project.id}
                  className="bg-card border border-border rounded-xl p-4"
                >
                  {editingProject?.id === project.id ? (
                    // Edit Form
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Title</Label>
                        <Input
                          value={editingProject.title}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              title: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Description</Label>
                        <Textarea
                          value={editingProject.description}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              description: e.target.value,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select
                          value={editingProject.category}
                          onValueChange={(value) =>
                            setEditingProject({
                              ...editingProject,
                              category: value,
                            })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>
                                {cat}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Image</Label>
                        <div className="flex items-center gap-4">
                          <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageUpload(e, true)}
                            className="flex-1"
                          />
                          {editingProject.image && (
                            <div className="relative w-16 h-16 rounded overflow-hidden">
                              <Image
                                src={editingProject.image || "/placeholder.svg"}
                                alt="Preview"
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={handleUpdateProject}
                          className="flex-1 bg-foreground text-background hover:bg-foreground/90"
                        >
                          <Save className="h-4 w-4 mr-2" />
                          Save Changes
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setEditingProject(null)}
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    // Display Mode
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                        <Image
                          src={project.image || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold truncate">{project.title}</h4>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {project.description}
                        </p>
                        <span className="inline-block px-2 py-1 text-xs bg-secondary rounded mt-1">
                          {project.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditingProject(project)}
                        >
                          <Edit2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDeleteProject(project.id)}
                          className="text-red-500 hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
