"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Pencil, Trash2, Plus, Search, X } from "lucide-react"

interface Student {
  id: number
  name: string
  email: string
  course: string
}

const initialStudents: Student[] = [
  { id: 1, name: "John Smith", email: "john@example.com", course: "Computer Science" },
  { id: 2, name: "Sarah Johnson", email: "sarah@example.com", course: "Mathematics" },
  { id: 3, name: "Mike Davis", email: "mike@example.com", course: "Physics" },
]

export function StudentManager() {
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [searchTerm, setSearchTerm] = useState("")
  const [isEditing, setIsEditing] = useState(false)
  const [editingId, setEditingId] = useState<number | null>(null)
  const [formData, setFormData] = useState({ name: "", email: "", course: "" })

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.course.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const resetForm = () => {
    setFormData({ name: "", email: "", course: "" })
    setIsEditing(false)
    setEditingId(null)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.course) return

    if (editingId !== null) {
      setStudents(
        students.map((s) =>
          s.id === editingId ? { ...s, ...formData } : s
        )
      )
    } else {
      const newStudent: Student = {
        id: Date.now(),
        ...formData,
      }
      setStudents([...students, newStudent])
    }
    resetForm()
  }

  const handleEdit = (student: Student) => {
    setFormData({ name: student.name, email: student.email, course: student.course })
    setEditingId(student.id)
    setIsEditing(true)
  }

  const handleDelete = (id: number) => {
    setStudents(students.filter((s) => s.id !== id))
    if (editingId === id) resetForm()
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="text-center">
          <h1 className="text-3xl font-bold text-foreground">Student Management</h1>
          <p className="mt-2 text-muted-foreground">Add, edit, and manage student records</p>
        </header>

        {/* Add/Edit Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{isEditing ? "Edit Student" : "Add New Student"}</span>
              {isEditing && (
                <Button variant="ghost" size="sm" onClick={resetForm}>
                  <X className="mr-1 h-4 w-4" /> Cancel
                </Button>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
              <Input
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="flex-1"
              />
              <Input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="flex-1"
              />
              <Input
                placeholder="Course"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                className="flex-1"
              />
              <Button type="submit">
                {isEditing ? (
                  <>
                    <Pencil className="mr-2 h-4 w-4" /> Update
                  </>
                ) : (
                  <>
                    <Plus className="mr-2 h-4 w-4" /> Add
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Search and Table */}
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CardTitle>Student List ({filteredStudents.length})</CardTitle>
              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            {filteredStudents.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                {searchTerm ? "No students found matching your search." : "No students yet. Add one above!"}
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead className="w-24 text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((student) => (
                      <TableRow key={student.id}>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell>{student.email}</TableCell>
                        <TableCell>{student.course}</TableCell>
                        <TableCell>
                          <div className="flex justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleEdit(student)}
                              className="h-8 w-8 text-primary hover:text-primary"
                            >
                              <Pencil className="h-4 w-4" />
                              <span className="sr-only">Edit {student.name}</span>
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleDelete(student.id)}
                              className="h-8 w-8 text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                              <span className="sr-only">Delete {student.name}</span>
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
