import HttpRequest from '@/lib/request'
// export const backendServer = "http://localhost:8090"
export const backendServer = "http://1.94.207.157:8090"
// export const backendServer = "https://fsq.meixiantm.com"
export const jwtServerInstance = new HttpRequest(backendServer)
