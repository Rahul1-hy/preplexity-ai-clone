'use client';
import React, { useEffect }from "react";
import { supabase } from "@/services/supabase";
import { useParams } from "next/navigation";
import { useState } from "react";
import Header from "./_components/Header";
import DisplayResult from "./_components/DisplayResult";
import { Badge, LucideImage, LucideList, LucideSparkles, LucideVideo } from "lucide-react";


function SearchQueryResult(){
    const { LibID } = useParams();
    const[searchInputRecord,setSearchInputRecord]=useState();
    useEffect(() => {
        GetSearchQueryRecord();

    },[])
    const GetSearchQueryRecord= async () => {
        
    let { data: Library, error } = await supabase
        .from('Library')
        .select('*')
        .eq('LibID', LibID)
          
        console.log("Library Data:", Library[0]);
        setSearchInputRecord(Library[0]);
     
     
        
    }
   
    
    return(
        <div>
            <Header searchInputRecord={searchInputRecord}/>
            <div className="px-10 md:px-20 lg:px-36 xl:px-56 mt-10">
                <DisplayResult searchInputRecord={searchInputRecord}/>
            </div>
            
        </div>
    )
}
export default SearchQueryResult;