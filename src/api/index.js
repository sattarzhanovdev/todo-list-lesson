import axios from "axios"

const BASE_URL = "https://todo-list-c87f6-default-rtdb.asia-southeast1.firebasedatabase.app"

export const API = {
  getTasks: () => axios.get(`${BASE_URL}/tasks.json`),
  addTask: (task) => axios.post(`${BASE_URL}/tasks.json`, JSON.stringify(task)),
  deleteTask: (taskId) => axios.delete(`${BASE_URL}/tasks/${taskId}.json`),
  putTask: (taskId, task) => axios.put(`${BASE_URL}/tasks/${taskId}.json`, JSON.stringify(task))
}