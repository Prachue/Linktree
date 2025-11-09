import Link from "next/link"

export default async function Page({ params }) {
    const { handle } = await params
    const item = {
        "_id": {
            "$oid": "68505f736d21b71ab8e3cc19"
        },
        "links": [
            {
                "link": "https://www.facebook.com/",
                "linktext": "facebook"
            },
            {
                "link": "https://www.instagram.com/",
                "linktext": "instagram"
            }
        ],
        "handle": "Prachyot Kumar",
        "pic": "https://media.licdn.com/dms/image/v2/D4E35AQHCBLqdUqogBQ/profile-framedphoto-shrink_400_400/B4EZbfSi4qHYAg-/0/1747502903151?e=1750705200&v=beta&t=6EYIt8bUyRHHGe9FC6kfBJXA4_gJ3ndfwoxmRzcVRqY"
    }
    return <div className="flex min-h-screen bg-purple-400 justify-center items-start py-10">
        < div className=" photo flex flex-col justify-center items-center gap-2" >
            <img className="w-30 h-30 border rounded-full" src={item.pic} alt="" />
            <span className="font-bold text-md">@{item.handle}</span>
            <span className="desc w-80 text-center ">Made to Create and innovate, please follow our links below to be in contact.</span>
            <div className="links flex flex-col gap-2 mt-4">
                {item.links.map((item, index) => {
                    return <Link key={index} href={item.link}><div className="py-4 px-2 bg-purple-100 shadow-lg rounded-md min-w-96 flex justify-center items-center" >
                        {item.linktext}</div></Link>



                })}
            </div>
        </div>
    </div >
}