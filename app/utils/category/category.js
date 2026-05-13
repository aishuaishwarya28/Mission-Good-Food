import axios from 'axios';

export const fetchCategoryData = async () => {
  let categoryCollection;
  if (process.env.NEXT_PUBLIC_THEME === 'default') {
    categoryCollection = process.env.CATEGORY_COLLECTION;
  } else {
    categoryCollection = `${process.env.SITE_ID}_${process.env.CATEGORY_COLLECTION}`;
  }
  try {
    const searchParameters = {
      q: '*',
      page: 1,
      per_page: 200
    };
    const response = await axios.get(
      `${process.env.TYPESENSE_BACKEND_URL}/${categoryCollection}/documents/search`,
      {
        headers: {
          'X-TYPESENSE-API-KEY': process.env.TYPESENSE_API_KEY,
          'Content-Type': 'application/json'
        },
        params: searchParameters
      }
    );

    const documents = response.data.hits.map((hit) => hit.document);

    return documents;
  } catch (error) {
    console.error('Error fetching category data:', error);
    throw error;
  }
};
