import axios from 'axios';
import { getCookie, setCookie, deleteCookie } from 'cookies-next';

export const getCartId = () => {
  const userId = getCookie('userId');
  if (userId) {
    return userId;
  }

  let cartId = getCookie('cartId');
  if (!cartId) {
    cartId = uuid().replace(/-/g, '').toUpperCase();
    setCookie('cartId', cartId, { path: '/' }); 
  }
  
  return cartId;
};
export const getWishListData = async () => {
  const userId = getCartId(); 
    try {
      const response = await axios.get(`/api/wishlist/getWishListData?userId=${userId}`);
 
      if(response.status === 200){
        const filteredProductIds = response.data.data.map(item => item.product_id);
        const data = getProductsFromTypesense(filteredProductIds)
        return data       
      }else if(response.status === 404){
        const array = []
        return array
      }
    //   return response.data;
    } catch (error) {
        console.log('==========>',error)
      return { error: error.message };
    }
  };

  export const addToWishList = async (product_id) => {
    const userId = getCartId();
   
    try {
      const response = await axios.post(`/api/wishlist/addToWishList?product_id=${product_id}&userId=${userId}`);
      return response.data;
  
    } catch (error) {
      return { error: error.message };
    }
  };  

  export const getProductsFromTypesense =async (Ids)=>{
    try {
        const response = await axios.get(`/api/wishlist?ids=${Ids}`);
      
        return response.data
    }catch(error){
        console.log('error',error)
    }
  }
  export const removeItemFromWishList = async (product_id) => {
    const userId = getCartId();
  
    try {
      const response = await axios.delete(`/api/wishlist/removeFromWishList?product_id=${product_id}&userId=${userId}`);
      if (response.status === 200) {
        return response.data;  
      } else {
        return null;
      }
  
    } catch (error) {
      return null;
    }
  }