"use server";

import { collections, dbConnect } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";

export const serializeMongo = async(data) => {
  return JSON.parse(JSON.stringify(data));
};

export const getProducts = async () => {
  const collection = await dbConnect(collections.PRODUCTS);

  const products = await collection.find().toArray();

  return await serializeMongo(products);
};

export const getSingleProduct = async (id) => {
  if (id.length != 24) {
    return {};
  }
  const qyery = { _id: new ObjectId(id) };
  const product = await (await dbConnect(collections.PRODUCTS)).findOne(qyery);
  return product || {};
}
