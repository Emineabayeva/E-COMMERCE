import { Navigate } from "react-router-dom";

import { useGetUserProfileQuery } from "../redux/api/userApi";


const GuestRoute = ({children})  => {
    const {data, isLoading} = useGetUserProfileQuery()
    if(isLoading) return <p>Yuklenir...</p>

    if(data?.user) {
        return <Navigate to="/" replace />
    }


    return children


}

export default GuestRoute



