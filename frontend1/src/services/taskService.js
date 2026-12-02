
import api from './api'

const tasksApiUrl = '/tasks'
const uploadsApiUrl = '/uploads'

export const getTasks = async () => {
  const response = await api.get(`${tasksApiUrl}/getTask`)
  return response.data.data
}

export const uploadImage = async (imageFile) => {
  const formData = new FormData()
  formData.append('image', imageFile)

  const response = await api.post(uploadsApiUrl, formData)

  if (!response.data?.imageUrl) {
    throw new Error('The upload response did not include an image URL.')
  }

  return response.data.imageUrl
}

export const createTask = async (taskData) => {
  const response = await api.post(`${tasksApiUrl}/create`, taskData)
  return response.data.data
}

export const updateTask = async (taskId, taskData) => {
  const response = await api.put(
    `${tasksApiUrl}/updateTask/${taskId}`,
    taskData
  )

  return response.data.data
}

export const deleteTask = async (taskId) => {
  const response = await api.delete(
    `${tasksApiUrl}/deleteTask/${taskId}`
  )

  return response.data.data
}
