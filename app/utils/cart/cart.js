import { v4 as uuid } from 'uuid';

import { getCookie, setCookie, deleteCookie } from 'cookies-next';
import axios from 'axios';
export const getCartId = () => {
  let cartId = getCookie('cartId');
  if (!cartId) {
    cartId = uuid();
    setCookie('cartId', cartId, { path: '/' });
  }

  return cartId;
};

export const addToCart = async (product) => {


  const cartId = getCartId();

  try {
    const response = await axios.post('/api/addToCart', {
      cartId,
      product
    });


    return response.data;
  } catch (error) {
    return { error: error.message };
  }
};

export const getCartData = async () => {
  const cartId = getCartId();
  if (!cartId) {
    throw new Error('Cart ID not found.');
  }

  try {
    const response = await axios.get(`/api/getCardData/${cartId}`);
  
    return response.data;
  } catch (error) {
    return { error: error.message };
  }
};

export const removeProductFromCart = async (productId) => {
  const cartId = getCartId();
  try {
    const response = await axios.delete(`/api/removeProductFromCart`, {
      params: {
        cartId,
        productId
      }
    });
    return response.data;
  } catch (error) {
    return { error: error.message };
  }
};

export const updateProductQty = async (itemId, quantity) => {
  const cartId = getCartId();
  try {
    const response = await axios.put(`/api/updateProductQty`, {
      cartId: cartId,
      item_id: itemId,
      quantity: quantity
    });

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

export const deleteCart = async () => {
  const cartId = getCartId();
  try {
    const response = await axios.delete(`/api/deletecart`, {
      params: { cartId }
    });
    if (response.status === 200) {
      // Clear the cartId cookie so a new cart is generated next time
      deleteCookie('cartId', { path: '/' });
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

export const mergeCartsintoUser = async () => {
  const userId = getCookie('userId');
  const cartId = getCookie('cartId');

  try {
    const response = await axios.put(`/api/mergeCartTouser`, {
      cartId: cartId,
      userId: userId
    });

    if (response.status === 200) {
      return response.data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};


export function transformCartData(updatedCart) {
  if (!updatedCart || !updatedCart.items) {
    return { items: [], order_summary: { total: 0, tax_amount: 0 } }
  }

  const items = updatedCart.items.map((item) => ({
    item_id: item.hash,
    product_title: item.productName,
    product_image_url: item.imageUrl,
    final_unit_price: Number(item.price),
    list_price: Number(item.price),
    line_price: Number(item.price),
    unit_price:Number(item.price),
    quantity: item.quantity,
    featured: false,
    sku:String(item.productId),
    tax_rate:18
  }))

  const total = updatedCart.items.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0
  )

  const currentCartId=  getCartId();

  return {
    cartId: currentCartId,
    items,
    customer: {
        "customer_id": "O0WmA7qEF8a0RAHCergTElRw3Yq2",
        "email": "test123@gmail.com",
        "is_guest": false,
        "name": "test",
        "phone": "",
        "pincode": 45
    },
    order_summary: {
      total,
      subtotal:total,
      tax_amount: 0,
      total_discount:0,
      shipping_cost:0,
      grand_total:total
    },
    shipping_address:{
        "address_id": "3BD38CDA1C3A40398092B940F0DEDD27",
        "address1": "exceloid",
        "address2": "Topaz Building",
        "city": "Hyd",
        "region": "Telangana",
        "country": "Australia",
        "postal_code": "505001",
        "phone": "06305586661"
    },
    billing_address: {
        "address_id": "3BD38CDA1C3A40398092B940F0DEDD27",
        "address1": "exceloid",
        "address2": "Topaz Building",
        "city": "Hyd",
        "region": "Telangana",
        "country": "Australia",
        "postal_code": "505001",
        "phone": "06305586661"
    },
    payment_method: {
        "payment_type": null,
        "card_holder_name": null,
        "card_last_four_digits": null,
        "payment_status": null
    },
    shipping_method: {
        "method_name": null,
        "shipping_cost": 0,
        "estimated_delivery_days": 5
    },
    total:total
  }
}

