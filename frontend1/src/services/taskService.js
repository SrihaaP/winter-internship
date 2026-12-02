import axios from 'axios'

const tasksApiUrl = (
  import.meta.env.VITE_TASKS_API_URL || '/tasks'
).replace(/\/+$/, '')
const uploadsApiUrl = tasksApiUrl.replace(/\/tasks$/, '/uploads')

export const getTasks = async () => {
  const response = await axios.get(`${tasksApiUrl}/getTask`)
  return response.data.data
}

export const uploadImage = async (imageFile) => {
  const formData = new FormData()
  formData.append('image', imageFile)

  const response = await axios.post(uploadsApiUrl, formData)
  if (!response.data?.imageUrl) {
    throw new Error('The upload response did not include an image URL.')
  }

  return response.data.imageUrl
}

export const createTask = async (taskData) => {
  const response = await axios.post(`${tasksApiUrl}/create`, taskData)
  return response.data.data
}

export const updateTask = async (taskId, taskData) => {
  const response = await axios.put(
    `${tasksApiUrl}/updateTask/${taskId}`,
    taskData
  )
  return response.data.data
}

export const deleteTask = async (taskId) => {
  const response = await axios.delete(`${tasksApiUrl}/deleteTask/${taskId}`)
  return response.data.data
}
