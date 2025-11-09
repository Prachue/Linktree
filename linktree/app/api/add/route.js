import clientPromise from "@/app/lib/mongodb";




export async function POST(request) {
    const body = await request.json();
    const client = await clientPromise;
    const db = client.db("bittree");
    const collection = db.collection("links");

    //IF THE HANDLE IS ALREADY PRESENT IN DATABASE THEN WE CANNOT CLAIM SO WE SHOULD WRITE CODE FOR IT
    const doc = await collection.findOne({ handle: body.handle })

    if (doc) {
        return Response.json({ sucess: false, error: true, message: 'This Bittree already exists! ', result: null, });
    }
    else {
        const result = await collection.insertOne(body);
        console.log(result);
        return Response.json({ sucess: true, error: false, message: 'Your Bittree has been generated! ', result: result, });
    }

}
