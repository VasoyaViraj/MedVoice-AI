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

    const { user, isLoaded, isSignedIn } = useUser();
    // const [userDetail, setUserDetail] = useState<UsersDetail | undefined>();
    const [userDetail, setUserDetail] = useState<any>();

    useEffect(() => {
        if (isLoaded && isSignedIn && user && !userDetail) {
            createNewUser();
        }
    }, [user, isLoaded, isSignedIn, userDetail])

    const createNewUser = async () => {
        try {
            const result = await axios.post('/api/users');
            setUserDetail(result.data);
            console.log("User details set:", result.data);
        } catch (error) {
            console.error("Error creating/fetching user:", error);
        }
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