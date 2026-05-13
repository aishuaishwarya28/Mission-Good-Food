import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

export const dynamic = 'force-dynamic';

export async function GET(req, { params }) {
  const { id } = await params; // Extract id from dynamic route

  let productCollection;
  if (process.env.NEXT_PUBLIC_THEME === 'default') {
    productCollection = process.env.NEXT_PUBLIC_PRODUCT_COLLECTION;
  } else {
    productCollection = `${process.env.NEXT_PUBLIC_SITE_ID}_${process.env.NEXT_PUBLIC_PRODUCT_COLLECTION}`;
  }
 

  try {
 

    const url = new URL(req.url);
    const timestamp = url.searchParams.get('timestamp') || '';
    const searchParameters = new URLSearchParams({
      q: id, // Use id from params instead of slug
      query_by: 'slug', // Verify this field exists in the Typesense collection
      per_page: '1',
      random: Math.random().toString(), // Add a random parameter to bypass caching
    });

    

    const typesenseApiKey = process.env.NEXT_PUBLIC_TYPESENSE_API_KEY;
    if (!typesenseApiKey) {
      throw new Error('TYPESENSE_API_KEY is not defined in the environment variables.');
    }

    const typesenseUrl = `${process.env.NEXT_PUBLIC_TYPESENSE_BACKEND_URL}/${productCollection}/documents/search?${searchParameters}`;
  

    const response = await axios.get(typesenseUrl, {
      headers: {
        'X-TYPESENSE-API-KEY': typesenseApiKey,
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    });

    const documents = response.data.hits.map((hit) => hit.document);
    if (documents.length === 0) {
     
      return NextResponse.json(
        { message: 'No product found for the given ID' },
        { status: 404 }
      );
    }

    return NextResponse.json(documents, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate, proxy-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0',
      },
    });
  } catch (error) {
    console.error('Error fetching product details:', {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
      // url: typesenseUrl,
    });
    return NextResponse.json(
      { message: 'Error', error: error.message, details: error.response?.data },
      { status: 500 }
    );
  }
}