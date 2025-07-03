"use client";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowRight,
  Atom,
  AudioLines,
  Cpu,
  Globe,
  Mic,
  Paperclip,
  SearchCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { AIModelsOptions } from "@/services/Shared";
import { supabase } from "@/services/supabase";
import { useUser } from "@clerk/nextjs";
import { Arrow } from "@radix-ui/react-dropdown-menu";

import { v4 as uuidv4 } from 'uuid'; // Importing uuidv4 for generating unique IDs
import { useRouter } from "next/navigation";

function ChatInputBox() {

  const[userSearchInput,setUserSearchInput]=useState();
  const[searchType,setSearchType]=useState("Search");
  const{user}=useUser();
  const[loading,setLoading]=useState(false);
  const router=useRouter();
  const onSearchQuery=async()=>{
    setLoading(true);
    // Handle search query logic here
    const LibID=uuidv4();
    const data =await supabase.from('Library').insert([
      {
        searchInput:userSearchInput,
        userEmail:user?.primaryEmailAddress?.emailAddress,
        type:searchType,
        LibID
      }
    ]).select();
    setLoading(false);
    // redirect to new screen with the LibID
    router.push('/search/'+LibID);
    console.log("Search Query Result:", data[0]);
    

    
  }

  return (
    <div className="flex flex-col h-screen items-center justify-center w-full">
      <Image src={"/logo.png"} alt="Logo" width={200} height={200} />
      <div className="p-5 w-full max-w-2xl border rounded-2xl mt-10">

        <div className="flex justify-between items-end ">
          <Tabs defaultValue="Search" className="w-[400px]">
            <TabsContent value="Search">
              <input
                type="text"
                placeholder="Ask anything"
                onChange={(e)=>setUserSearchInput(e.target.value,)}
                className="w-full p-4 outline-none border-none"
              />
            </TabsContent>
            <TabsContent value="Research">
              <input
                type="text"
                placeholder="Research anything"
                onChange={(e)=>setUserSearchInput(e.target.value, )}
                className="w-full p-4 outline-none border-none"
              />
            </TabsContent>
            <TabsList>
              <TabsTrigger value="Search" className={"text-primary"} onClick={()=>setSearchType('search')}>
                <SearchCheck />
                Search
              </TabsTrigger>
              <TabsTrigger value="Research" className={"text-primary"}onClick={()=>setSearchType('research')}>
                <Atom />
                Research
              </TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="flex gap-4 items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost">
                  <Cpu className="text-gray-500 h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {/* <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator /> */}
                {AIModelsOptions.map((model,index) =>(
                    <DropdownMenuItem>
                        <div className="mb-1">
                            <h2 className="text-sm">{model.name}</h2>
                            <p className="text-xs">{model.desc}</p>
                        </div>
                    </DropdownMenuItem>
                ))}
               
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost">
              <Globe className="text-gray-500 h-5 w-5" />
            </Button>
            <Button variant="ghost">
              <Paperclip className="text-gray-500 h-5 w-5" />
            </Button>
            <Button variant="ghost">
              <Mic className="text-gray-500 h-5 w-5" />
            </Button>

            <Button onClick={()=> userSearchInput ? onSearchQuery() : null} >
              {!userSearchInput?<AudioLines className="text-white h-5 w-5" />
              :<ArrowRight className="text-white h-5 w-5" disabled={loading}/>}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatInputBox;
