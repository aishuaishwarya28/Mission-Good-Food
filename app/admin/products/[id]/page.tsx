
// app/admin/products/[id]/page.tsx
// app/admin/products/edit/[id]/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';

interface ProductDetails {
  addons: any;
  id: string;
  externalId: string;
  name: string;
  name2?: string | null;
  description?: string | null;
  shortDescription?: string | null;
  slug?: string | null;
  categorySlug?: string | null;
  brandSlug?: string | null;
  parentCategorySlug?: string | null;
  imageUrl?: string | null;
  salePrice: number;
  listPrice: number;
  taxRate?: number | null;
  isBestSeller: boolean;
  promoApplicable?: string | null;
  colorCode?: string | null;
  productionCenter?: string | null;
  upc?: string | null;
  uomName?: string | null;
  returnable: boolean;
  returnDays?: string | null;
  shelfLife?: string | null;
  productCategoryName?: string | null;
  productCategoryId?: string | null;
  parentCategory?: string | null;
  parentCategoryId?: string | null;
  brand?: string | null;
  varientFlag: string;
  metaTitle: string | null; 
  metaDescription: string | null;
  metaKeywords: string | null;
}

export default function ProductEdit() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [product, setProduct] = useState<ProductDetails | null>(null);
 
  const [editedProduct, setEditedProduct] = useState<Partial<ProductDetails>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/dbproducts/${id}`);
        if (!res.ok) throw new Error('Failed to load product');
        const data = await res.json();
        setProduct(data);
        setEditedProduct(data);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    setError(null);

    try {
      const res = await fetch(`/api/dbproducts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editedProduct),
         });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save product');
      }
      const updated = await res.json();
      setProduct(updated);
      setEditedProduct(updated);
      alert('Product saved successfully!');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="p-12 text-center text-gray-600">Loading product...</div>;
  if (error) return <div className="p-12 text-center text-red-600">{error}</div>;
  if (!product) return <div className="p-12 text-center text-gray-600">Product not found</div>;

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => router.back()}
              className="text-gray-600 hover:text-gray-900 font-medium"
            >
              ← Back
            </button>
            <h1 className="text-3xl font-bold text-gray-900">Edit Product</h1>
          </div>
        </div>

        {/* Main Form - No Tabs */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {/* Basic Info */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Basic Information</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                <input
                  type="text"
                  value={editedProduct.name || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name 2 (Long Description)</label>
                <input
                  type="text"
                  value={editedProduct.name2 || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, name2: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Slug</label>
                <input
                  type="text"
                  value={editedProduct.slug || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, slug: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">SKU / UPC</label>
                <input
                  type="text"
                  value={editedProduct.upc || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, upc: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

                 <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">External ID</label>
                <input
                  type="text"
                  value={editedProduct.externalId || ''}
                  readOnly
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
                />
              </div>




         <div className="space-y-6">
         <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">SEO</h2>
                 <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">MetaTitle</label>
                <input
                  type="text"
                  value={editedProduct.metaTitle || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, metaTitle: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">MetaDescription</label>
                <input
                  type="text"
                  value={editedProduct.metaDescription || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, metaDescription: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">MetaKeywords</label>
                <input
                  type="text"
                  value={editedProduct.metaKeywords || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, metaKeywords: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>
              </div>

           
            </div>

            {/* Pricing & Status */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Pricing & Status</h2>

           {/* Addons / Variant Pricing */}
<div className="md:col-span-3 space-y-6">
  <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Variant Pricing (Addons)</h2>

  {product.addons && product.addons.length > 0 ? (
    <div className="space-y-6">
      {product.addons.map((addon, index) => (
        <div key={addon.mProductAddOnId || index} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            {/* Addon Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Variant Name
              </label>
              <input
                type="text"
                value={addon.name || ''}
                readOnly
                className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-100"
              />
            </div>

            {/* Sale Price for this variant */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sale Price (₹)
              </label>
              <input
                type="number"
                value={addon.price || 0}
                onChange={(e) => {
                  const newAddons = [...(editedProduct.addons || product.addons)];
                  newAddons[index] = { ...newAddons[index], price: parseFloat(e.target.value) || 0 };
                  setEditedProduct({ ...editedProduct, addons: newAddons });
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Optional: List Price per variant (if needed later) */}
            {/* You can add another input here if listPrice exists per addon */}
          </div>

          {/* Optional: Show related product info */}
          {addon.mAddonProduct && (
            <p className="text-xs text-gray-500 mt-3">
              Linked Product: {addon.mAddonProduct.name}
            </p>
          )}
        </div>
      ))}
    </div>
  ) : (
    <div className="text-center py-8 text-gray-500">
      No variants/addons defined for this product.
      <br />
      <span className="text-sm">Base price is used:</span>
    </div>
  )}

  {/* Fallback: Base Price (if no addons) */}
  {(!product.addons || product.addons.length === 0) && (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Base Sale Price</label>
        <input
          type="number"
          value={editedProduct.salePrice || 0}
          onChange={(e) => setEditedProduct({ ...editedProduct, salePrice: parseFloat(e.target.value) || 0 })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Base List Price</label>
        <input
          type="number"
          value={editedProduct.listPrice || 0}
          onChange={(e) => setEditedProduct({ ...editedProduct, listPrice: parseFloat(e.target.value) || 0 })}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
        />
      </div>
    </div>
  )}
</div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tax Rate (%)</label>
                <input
                  type="number"
                  value={editedProduct.taxRate || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, taxRate: parseInt(e.target.value) || null })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={editedProduct.isBestSeller || false}
                  onChange={(e) => setEditedProduct({ ...editedProduct, isBestSeller: e.target.checked })}
                  className="h-5 w-5 text-green-600 rounded focus:ring-green-500"
                />
                <label className="text-sm font-medium text-gray-700">Best Seller</label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Variant Flag</label>
                <select
                  value={editedProduct.varientFlag || 'N'}
                  onChange={(e) => setEditedProduct({ ...editedProduct, varientFlag: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                >
                  <option value="N">No</option>
                  <option value="Y">Yes</option>
                </select>
              </div>
            </div>

            {/* Category & Logistics */}
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Category & Logistics</h2>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Product Category</label>
                <input
                  type="text"
                  value={editedProduct.productCategoryName || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, productCategoryName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Parent Category</label>
                <input
                  type="text"
                  value={editedProduct.parentCategory || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, parentCategory: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">UOM Name (e.g., Kg, Pc)</label>
                <input
                  type="text"
                  value={editedProduct.uomName || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, uomName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Shelf Life</label>
                <input
                  type="text"
                  value={editedProduct.shelfLife || ''}
                  onChange={(e) => setEditedProduct({ ...editedProduct, shelfLife: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={editedProduct.returnable || false}
                  onChange={(e) => setEditedProduct({ ...editedProduct, returnable: e.target.checked })}
                  className="h-5 w-5 text-green-600 rounded focus:ring-green-500"
                />
                <label className="text-sm font-medium text-gray-700">Returnable</label>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-12 flex gap-4 justify-start">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-10 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 disabled:opacity-70 transition"
            >
              {saving ? 'Saving...' : 'SAVE'}
            </button>
            <button className="px-10 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition">
              ACTIVATE PRODUCT
            </button>
            <button className="px-10 py-3 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 transition">
              LIST PRODUCT (DRAFT)
            </button>
          </div>

          {error && <div className="mt-6 text-red-600 text-center">{error}</div>}
        </div>
      </div>
    </div>
  );
}
