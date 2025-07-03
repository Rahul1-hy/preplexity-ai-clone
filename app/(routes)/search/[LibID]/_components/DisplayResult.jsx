import React, { useState } from 'react'
import { Badge, LucideImage, LucideList, LucideSparkles, LucideVideo } from 'lucide-react';
import AnswerDisplay from './AnswerDisplay';
import { useEffect } from 'react';
import axios from 'axios';
import { SEARCH_RESULT } from "@/services/Shared";
import { supabase } from '@/services/supabase';
import { useParams } from 'next/navigation';

const tabs=[
    {label:'Answer',icon:LucideSparkles},
    {label:'Images',icon:LucideImage},
    {label:'Videos',icon:LucideVideo},
    {label:'Source',icon:LucideList,Badge:10},
];

function DisplayResult({searchInputRecord}) {
    const [activeTab, setActiveTab] = useState('Answer');
    const [searchResult, setSearchResult] =useState(SEARCH_RESULT);
    const {LibID}= useParams();
    useEffect(() => {
      //update this method
      searchInputRecord && GetSearchApiResult();
    },[searchInputRecord]);

    const GetSearchApiResult=async()=>{
    //   const result=await axios.post('/api/brave-search-api',{
    //     searchInput: searchInputRecord?.searchInput,
    //     searchType: searchInputRecord?.type
    // });
    
    // console.log(result.data);
    const searchResp= SEARCH_RESULT;
   // save to db
    const formattedSearchResp = searchResp?.web?.results?.map((item, index) => (
      {
        title:item?.title,
        description:item?.description,
        long_name:item?.profile?.long_name,
        img:item?.profile?.img,
        url:item?.url,
        thumbnail:item?.thumbnail?.src
      }

    ))
  
    console.log("Formatted Search Response:", formattedSearchResp);
     // fetch from db
    
    const { data, error } = await supabase
      .from('Chats')
      .insert([
      {
        LibID: LibID,
        searchResult: formattedSearchResp
       },
    ])
  .select()
  console.log('inserted data', data);
          
   //pass to llm model
    }
  return (
    <div className='mt-7'>
        <h2 className='font-medium text-3xl line-clamp-2'>{searchInputRecord?.searchInput}</h2>
        <div className='flex items-center space-x-6 border-b border-gray pb-2 mt-6'>
            {tabs.map(({label, icon: Icon, Badge }) => (
                <button key={label}
                onClick={()=>setActiveTab(label)}
                className={`flex items-center gap-1 relative text-sm font-medium text-gray-700 hover:text-black ${activeTab === label ? 'text-black' : ''}`}>
                    <Icon className='h-4 w-4' />
                    <span>{label}</span>
                    {Badge && (
                        <span className='ml-1 text-xs bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded'>
                            {Badge}
                        </span>
            )}
            {activeTab === label && (
                <span className='absolute -bottom-2 left-0 w-full h-0.5 bg-black rounded'></span>)}
                </button>
            ))}
            <div className='ml-auto text-sm text-gray-500'>
                1 task <span className='ml-1'></span>
            </div>

        </div>
      <div>
        {activeTab=='Answer'?
        <AnswerDisplay searchResult={searchResult}/>:null
        }
      </div>
    </div>
  )
}

export default DisplayResult
