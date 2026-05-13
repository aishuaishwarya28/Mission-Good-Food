import axios from 'axios';
export const getRandomProductsData = async () => {
  let limit = 50;


  let productCollection;
  if (process.env.NEXT_PUBLIC_THEME === 'default') {
    productCollection = process.env.NEXT_PUBLIC_PRODUCT_COLLECTION;
  } else {
    productCollection = `${process.env.NEXT_PUBLIC_SITE_ID}_${process.env.NEXT_PUBLIC_PRODUCT_COLLECTION}`;
  }
  try {
    // if(req===''){
    //     console.log('req is empty')
    //   return []
    // }
    // else{
    // const url = new URL(req.url);
    // const search = url.searchParams.get('search') || '';
    // const Page = url.searchParams.get('page') || '';
    // const filter=url.searchParams.get('available') || '';
    // const brand = url.searchParams.get('brand') || '';
    // const category = url.searchParams.get('category') || '';
    // const salePrice = url.searchParams.get('sale_price') || '';
    const search = '';
    const Page = 1;
    const filter = null;
    const brand = null;
    const category = null;
    const salePrice = null;
    let filterByConditions = [];
    if (salePrice) {
      const uniqueSalePrice = Array.from(new Set(salePrice.split(',')));
      const salePriceFilter = `sale_price: [${uniqueSalePrice.map((id) => `'${id}'`).join(', ')}]`;
      filterByConditions.push(salePriceFilter);
    }
    if (brand) {
      const uniqueBrand = Array.from(new Set(brand.split(',')));
      const brandFilter = `brand: [${uniqueBrand.map((id) => `'${id}'`).join(', ')}]`;
      filterByConditions.push(brandFilter);
    }

    if (category) {
      const uniqueCategory = Array.from(new Set(category.split(',')));
      const categoryFilter = `product_category_name: [${uniqueCategory
        .map((id) => `'${id}'`)
        .join(', ')}]`;
      filterByConditions.push(categoryFilter);
    }
    const varientFlagFilter = `varientFlag:"N"`;
    filterByConditions.push(varientFlagFilter);
    const filterBy = filterByConditions.length > 0 ? filterByConditions.join(' && ') : '';

    const searchParameters = {
      q: search || '*',
      query_by: 'name',
      page: Page,
      per_page: limit,
      filter_by: filterBy,
      facet_by: 'brand,product_category_name',
      sort_by: '_text_match:asc'
    };

    const response = await axios.get(
      `${process.env.NEXT_PUBLIC_TYPESENSE_BACKEND_URL}/${productCollection}/documents/search`,
      {
        headers: {
          'X-TYPESENSE-API-KEY': process.env.NEXT_PUBLIC_TYPESENSE_API_KEY,
          'Content-Type': 'application/json'
        },
        params: searchParameters
      }
    );
   
    return response.data;
    // }
  } catch (error) {
    console.error('Error fetching random products:', error);
    throw error;
  }
};
