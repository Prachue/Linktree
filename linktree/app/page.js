"use client"
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
export default function Home() {
  const router = useRouter()

  const [text, settext] = useState("")
  

  const createTree=() => {
    router.push(`/generate?handle=${text}`)


  }



  return (
    <main>
      <section className="bg-[#254f1a] min-h-[100vh] flex">
        <div className="flex w-[50vw] flex-col justify-center items-center ml-[5vw] gap-5 mt-40">
          <div>
            <p className="text-yellow-300 font-bold text-7xl">Everything you</p>
            <p className="text-yellow-300 font-bold text-7xl">are. In one,</p>
            <p className="text-yellow-300 font-bold text-7xl">simple link in bio.</p>
          </div>

          <div>
            <p className="text-white text-2xl text-yellow-300 pl-5">Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create, curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.</p>
          </div>
          <div className="flex gap-3 mr-65 mt-8">
            <input value={text} onChange={(e)=>settext(e.target.value)} className="bg-white p-3 rounded-lg border-white border-3 focus:outline-green-800" type="text" placeholder="Enter your handle" />
            <button  onClick={() => createTree()}  className="bg-[#e9c0e9] rounded rounded-4xl p-3 font-semibold cursor-pointer">claim your Bittree</button>
          </div>
        </div>
        <div className="flex w-[50vw] flex-col justify-center items-center mr-[5vw] mt-40"><img className="h-100" src="/home.png" alt="home page image" /></div>
      </section>
      <section className="bg-[#e9c0e9] min-h-[100vh]">
        sdfdff
      </section>
    </main>
  );
}
