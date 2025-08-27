"use server"

import dbConnect, { collectionNameObj } from "@/app/lib/dbConnect"

export const registeruser = async (payload) => {
  const userCollection = dbConnect(collectionNameObj.userCollection)

  // check if user exists
  const user = await userCollection.findOne({ email: payload.email })
  if (!user) {
    const result = await userCollection.insertOne(payload)
    result.insertedId = result.insertedId.toString()
    return { success: true, user: { ...payload, _id: result.insertedId } }
  }

  return { success: false, message: "User already exists" }
}
