import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  createTask,
  deleteTask,
  getTasks,
  uploadImage,
  updateTask,
} from '@/services/taskService'

const emptyForm = {
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  imageUrl: '',
}

const getErrorMessage = (error) =>
  error.response?.data?.message ||
  error.response?.data?.msg ||
  error.message ||
  'Unable to complete the task request.'

const Task = () => {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const imageInputRef = useRef(null)

  useEffect(() => {
    const loadTasks = async () => {
      try {
        setTasks(await getTasks())
      } catch (requestError) {
        setError(getErrorMessage(requestError))
      } finally {
        setLoading(false)
      }
    }

    loadTasks()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
  }

  const clearImageSelection = () => {
    setImageFile(null)
    if (imageInputRef.current) {
      imageInputRef.current.value = ''
    }
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    clearImageSelection()
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.title.trim()) {
      setError('Task title is required.')
      return
    }

    setSaving(true)

    try {
      let imageUrl = form.imageUrl
      if (imageFile) {
        try {
          imageUrl = await uploadImage(imageFile)
        } catch (uploadError) {
          setError(`Image upload failed: ${getErrorMessage(uploadError)}`)
          return
        }
      }

      const taskData = {
        title: form.title.trim(),
        description: form.description,
        status: form.status,
        priority: form.priority,
        imageUrl,
      }

      if (editingId) {
        const updatedTask = await updateTask(editingId, taskData)
        setTasks((currentTasks) =>
          currentTasks.map((task) =>
            task._id === editingId ? updatedTask : task
          )
        )
      } else {
        const createdTask = await createTask(taskData)
        setTasks((currentTasks) => [createdTask, ...currentTasks])
      }

      resetForm()
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (task) => {
    setEditingId(task._id)
    clearImageSelection()
    setForm({
      title: task.title || '',
      description: task.description || '',
      status: task.status || 'pending',
      priority: task.priority || 'medium',
      imageUrl: task.imageUrl || '',
    })
    setError('')
  }

  const handleDelete = async (taskId) => {
    if (!window.confirm('Delete this task?')) {
      return
    }

    setError('')
    setDeletingId(taskId)

    try {
      await deleteTask(taskId)
      setTasks((currentTasks) =>
        currentTasks.filter((task) => task._id !== taskId)
      )
      if (editingId === taskId) {
        resetForm()
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 p-6 text-left">
      <header>
        <h1 className="text-3xl font-bold">Task Management</h1>
        <p className="mt-2 text-muted-foreground">
          Create, update, and track your tasks.
        </p>
      </header>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border bg-card p-5"
      >
        <h2 className="text-xl font-semibold">
          {editingId ? 'Edit task' : 'Create task'}
        </h2>

        <div className="space-y-2">
          <Label htmlFor="task-title">Title</Label>
          <Input
            id="task-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Task title"
            required
            maxLength={200}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="task-description">Description</Label>
          <textarea
            id="task-description"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Task description (optional)"
            rows={3}
            className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="task-image">Image (optional)</Label>
          <Input
            ref={imageInputRef}
            id="task-image"
            type="file"
            accept="image/*"
            onChange={(event) => setImageFile(event.target.files?.[0] || null)}
          />
          {editingId && form.imageUrl && !imageFile && (
            <p className="text-sm text-muted-foreground">
              Current image will be kept unless you choose a replacement.
            </p>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="task-status">Status</Label>
            <select
              id="task-status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In progress</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="task-priority">Priority</Label>
            <select
              id="task-priority"
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="h-9 w-full rounded-lg border border-input bg-background px-3 text-sm"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="submit" disabled={saving}>
            {saving ? 'Saving...' : editingId ? 'Save changes' : 'Create task'}
          </Button>
          {editingId && (
            <Button
              type="button"
              variant="outline"
              onClick={resetForm}
              disabled={saving}
            >
              Cancel
            </Button>
          )}
        </div>
      </form>

      {error && (
        <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm text-destructive">
          {error}
        </p>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Tasks</h2>
        {loading ? (
          <p role="status">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="rounded-lg border p-5 text-muted-foreground">
            No tasks yet. Create one above to get started.
          </p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Task</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tasks.map((task) => (
                <TableRow key={task._id}>
                  <TableCell className="whitespace-normal">
                    <p className="font-medium">{task.title}</p>
                    {task.imageUrl && (
                      <img
                        src={task.imageUrl}
                        alt={`${task.title} attachment`}
                        loading="lazy"
                        className="mt-2 h-20 w-20 rounded-md object-cover"
                      />
                    )}
                    {task.description && (
                      <p className="mt-1 text-muted-foreground">
                        {task.description}
                      </p>
                    )}
                  </TableCell>
                  <TableCell>{task.status}</TableCell>
                  <TableCell>{task.priority}</TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => handleEdit(task)}
                        disabled={saving || deletingId === task._id}
                      >
                        Edit
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        onClick={() => handleDelete(task._id)}
                        disabled={deletingId === task._id}
                      >
                        {deletingId === task._id ? 'Deleting...' : 'Delete'}
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </section>
    </main>
  )
}

export default Task
