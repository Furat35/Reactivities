import axios from 'axios'

// let accessToken =
//   localStorageToken != null ? (JSON.parse(localStorageToken) as LoginResponseModel).accessToken : ''

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // headers: { Authorization: `Bearer ${useUserStore().getAccessToken}` },
})

axiosInstance.interceptors.request.use((config) => {
//   const userStore = useUserStore()
//   const token = userStore.getAccessToken

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`
//   }

  return config
})

axiosInstance.interceptors.response.use(
  (response) => response,
  (err) => {
    // if (err.response && err.response.status === 401) {
    //   router.push({ name: 'login' })
    //   toast.warning(`Unauthenticated user!`)
    // }

    return Promise.reject(err)
  },
)

export { axiosInstance }
