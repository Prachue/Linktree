"use client"

// import React, { useState } from 'react'
import Image from 'next/image'
import React from 'react'
import { useState } from 'react'
// import 'react-toastify/dist/ReactToastify.css'


import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import { useSearchParams } from 'next/navigation'

const page = () => {
    const searchParams=useSearchParams()
    // const [link, setlink] = useState("")
    // const [linktext, setlinktext] = useState("")
    const [links, setLinks] = useState([{ link: "", linktext: "" }])
    const [handle, sethandle] = useState(searchParams.get('handle'))
    const [pic, setpic] = useState("")


    const addLinks = () => {
        setLinks(links.concat([{ linktext: "", link: "" }]))
    }

    const handleChange = (index, link, linktext) => {
        setLinks((initialLinks) => {
            return initialLinks.map((item, i) => {
                if (i == index) {
                    return { link, linktext }
                }
                else {
                    return item
                }

            })
        })
    }

    const submitLinks = async () => {
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "links": links,
            // "linktext": text,
            "handle": handle,
            "pic": pic
        });
        console.log(raw)

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"   
        };

        const r = await fetch("http://localhost:3000/api/add", requestOptions)
        const result = await r.json()
        if (result.success) {
            toast(result.message)
            setLinks([])
            setpic("")
            sethandle("")

        }
        else {
            toast(result.message)
        }


        // const data = {
        //     "link": link,
        //     "linktext": text,
        //     "handle": handle
        // };

        // let r = await fetch("http://localhost:3000/api/add", {method:"POST",headers:{"content-Type":"application/json"},body:JSON.stringify(data),redirect:"follow"})
        // let result = await r.json()
        // toast(result.message)

        //AFTER ADDING THE DATA INTO DATABASE NOW SET THOSE INPUT BOXES TO EMPTY SO WE CAN ENTER NEW DATA AGAIN

        // setlink("")
        // setlinktext("")

    }



    return (
        <div className='bg-[#d5a23c] min-h-screen flex'>
            <div className="bg-[#d5a23c] flex flex-col col1 w-[50vw] justify-center items-center gap-6 mt-40 text-gray-900">
                <h1 className='font-bold text-4xl'>Create Your Bittree</h1>
                <div className='flex flex-col gap-3'>
                    <h2 className='font-semibold text-2xl'>Step 1: Claim your Handle</h2>
                    <input value={handle || ""} onChange={e => { sethandle(e.target.value) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-100 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Choose a Handle' />
                    <h2 className='font-semibold text-2xl'>Step 2: Add Links</h2>
                    <div className='flex flex-col gap-2 max-h-100 justify-center overflow-y-auto'>
                        {links && links.map((item, index) => {
                            return <div key={index} className='flex gap-2 mt-1'>
                                <input value={item.linktext || ""} onChange={e => { handleChange(index, item.link, e.target.value) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-45 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Enter link text' />
                                <input value={item.link || ""} onChange={e => { handleChange(index, e.target.value, item.linktext) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-45 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Enter link' />
                            </div>
                        })}


                        {/* <input value={linktext || ""} onChange={e => { setlinktext(e.target.value) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-45 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Enter link text' />
                        <input value={link || ""} onChange={e => { setlink(e.target.value) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-45 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Enter link' /> */}
                        <button onClick={() => addLinks()} className='bg-purple-500 p-3 rounded-full cursor-pointer font-semibold hover:border hover:border-2 hover:border-amber-400 font-bold w-30 ml-32'>+Add Link</button>
                    </div>
                    <h2 className='font-semibold text-2xl'>Step 3: Add Picture and Finalize</h2>
                    <div className='flex flex-col gap-4'>
                        <input value={pic || ""} onChange={e => { setpic(e.target.value) }} className='bg-white px-4 py-3 focus:outline-green-500 rounded-full w-100 border border-purple-400 border-2 hover:border-purple-500' type="text" placeholder='Enter link to your Picture' />
                        <button disabled={pic=="" || handle=="" || links[0].linktext=="" || links[0].link==""} onClick={() => submitLinks()} className='bg-purple-500 disabled:bg-purple-300 disabled:cursor-not-allowed p-3 w-80 ml-11 rounded-full cursor-pointer font-semibold hover:border hover:border-2 hover:border-amber-400'>Create your Bittree</button>
                    </div>
                </div>
            </div>
            <div className="bg-[#d5a23c] flex flex-col col2 w-[50vw]">
                <img className='w-[50vw] h-[100vh]' src="/back.webp" alt="background image" />
                <ToastContainer />
            </div>

        </div>

    )
}

export default page