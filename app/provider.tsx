"use client"

import { UserDetailContext } from '@/context/UserDetailContext';
import { useUser } from '@clerk/nextjs';
import axios from 'axios';
import React, { useEffect, useState } from 'react'

export type UsersDetail = {
    name : string,
    email : string,
    credits : number
};

const Provider = ({
    children,
}: Readonly<{
    children :React.ReactNode;
}>) => {

    const user = useUser();
    // const [userDetail, setUserDetail] = useState<UsersDetail | undefined>();
    const [userDetail, setUserDetail] = useState<any>();

    useEffect(() => {
        if(user){
            createNewUser();
        }
        // user && createNewUser();
    }, [user])

    const createNewUser = async () => {
        const result = await axios.post('/api/users');
        setUserDetail(result.data);
        console.log("user", userDetail);
    }

    return (
        <div>
            <UserDetailContext.Provider value={{userDetail, setUserDetail}}>
                {children}
            </UserDetailContext.Provider>
        </div>
    )
}

export default Provider