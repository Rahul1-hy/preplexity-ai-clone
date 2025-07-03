"use client"
import { supabase } from "@/services/supabase";
import React, { use, useEffect, useState} from "react";
import { useUser } from "@clerk/nextjs";
import { UserDetailContext } from "@/context/UserDetailContext";

function Provider({ children })
{

    const { user } = useUser();
    const[userDetail,setUserDetail]=useState();
    useEffect(() => {
        user && CreateNewUser();
    },[user])

    
    const CreateNewUser=async () => {
        // if user already exists, do nothing
      
        let { data: Users, error } = await supabase
            .from('Users')
            .select('*')
            .eq('email',user?.primaryEmailAddress?.emailAddress);

        if (error) {
        console.error("Supabase select error:", error);
        return;
        }
        
        if(Users.length === 0 ) {
            const { data, error:insertError } = await supabase
            .from('Users')
            .insert([
            { 
             name: user?.fullName,
             email: user?.primaryEmailAddress?.emailAddress   
             },
        ])
        
        .select();
         if (insertError) {
            console.error("Supabase insert error:", insertError);
        } else {
            console.log("Inserted user:", data);
        }
        setUserDetail(data[0]);
        return;
          
    }
    setUserDetail(Users[0]);
    }
    return(
        <UserDetailContext.Provider value={{ userDetail, setUserDetail }}>
         {/* This div is used to wrap the children components */}
       
        <div className="w-full">
            {children}
        </div>
         </UserDetailContext.Provider>
    )
}
export default Provider;