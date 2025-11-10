const LOCAL_JWT_KEY = "jskdfls";
const LOCAL_REFRESH_KEY = "jskdfrt";
export const setJwtToken = (jwtToken) => {
    sessionStorage.setItem(LOCAL_JWT_KEY, jwtToken)
}
export const getJwtToken = () => {
    return sessionStorage.getItem(LOCAL_JWT_KEY)
}
export const setRefreshToken = (refToken) => {
    sessionStorage.setItem(LOCAL_REFRESH_KEY, refToken)
}
export const getRefreshToken = () => {
    return sessionStorage.getItem(LOCAL_REFRESH_KEY)
}
export const getTokenUser = () => {
    // let userString = decodeURIComponent(
    //         window.atob(getJwtToken().split('.')[1])
    // )
    // return JSON.parse(userString).user_name;
    // let userString = decodeURIComponent(
    //     window.atob(getJwtToken().split('.')[1])
    // )
    // return JSON.parse(userString).sub
    return getJwtToken();
}