
'use client';

import React, { useEffect, useState } from 'react';
import { Pencil } from "lucide-react";
import Image from 'next/image';
import router, { useRouter } from 'next/navigation';
// import { PencilIcon } from '@heroicons/react/24/outline';

interface ProductType {
  id: string;
  externalId: string;
  name: string;
  name2?: string | null;
  slug?: string | null;
  imageUrl?: string | null;
  salePrice: number;
  listPrice: number;
  isBestSeller: boolean;
  brand?: string | null;
  upc?: string | null;
  productCategoryName?: string | null;
  varientFlag: string;
  createdAt: string;
  updatedAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

export default function Product() {
 const router = useRouter();
  const [products, setProducts] = useState<ProductType[]>([]);

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    pages: 1,
  });
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = async (page: number = 1, searchTerm: string = '') => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: pagination.limit.toString(),
        ...(searchTerm && { search: searchTerm }),
      });

      const res = await fetch(`/api/dbproducts?${params}`);

      if (!res.ok) {
        throw new Error('Failed to fetch products');
      }

      const data = await res.json();

      setProducts(data.products || []);
      setPagination(data.pagination || pagination);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(pagination.page, search);
  }, [pagination.page]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPagination((prev) => ({ ...prev, page: 1 })); // Reset to page 1 on new search
    fetchProducts(1, search);
  };

  const handlePageChange = (newPage: number) => {
    setPagination((prev) => ({ ...prev, page: newPage }));
  };

  return (
    <div className="min-h-screen bg-gray-50 -py-1">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-1">
          <h1 className="text-3xl font-bold text-gray-900">Products</h1>
          {/* <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
              Report
            </button>
            <button className="px-5 py-2.5 bg-green-600 text-white rounded-md hover:bg-green-700 transition flex items-center gap-2">
              Export
            </button>
          </div> */}
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="bg-white shadow rounded-lg p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-end">
            <div className="flex-1">
              <input
                type="text text-sm"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter by name, SKU, brand or value"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  fetchProducts(1, '');
                }}
                className="px-6 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400"
              >
                Clear
              </button>
            </div>
          </div>

          {/* <div className="mt-4 flex gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              Show B2B
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" className="rounded" />
              Show B2C
            </label>
          </div> */}
        </form>

        {/* Products Table */}
        <div className="bg-white shadow rounded-lg overflow-hidden">
          {loading ? (
            <div className="p-12 text-center text-gray-500">Loading products...</div>
          ) : error ? (
            <div className="p-12 text-center text-red-600">{error}</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center text-gray-500">No products found</div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Image
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Name
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        SKU / UPC
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Slug
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {products.map((product) => (
                   <tr key={product.id} className="hover:bg-gray-50">
  {/* Image */}
  <td className="px-6 py-4 whitespace-nowrap">
    {product.imageUrl ? (
      <Image
        src={product.imageUrl}
        alt={product.name}
        width={60}
        height={60}
        className="rounded-md object-cover"
      />
    ) : (
      <div className="w-16 h-16 bg-gray-200 rounded-md flex items-center justify-center text-gray-500 text-xs">
        No Image
      </div>
    )}
  </td>

  {/* Name */}
  <td className="px-6 py-4 text-sm text-gray-900">
    <div className="font-medium">{product.name}</div>
  </td>

  {/* Description */}
  <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
    {product.name2 ? (
      <p className="text-xs leading-relaxed truncate">
        {product.name2}
      </p>
    ) : (
      <span className="text-gray-400 italic">—</span>
    )}
  </td>

  {/* SKU / UPC */}
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
    {product.upc || product.externalId || '—'}
  </td>

  {/* Brand */}
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
    {product.slug || '—'}
  </td>

  {/* Category */}
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
    {product.productCategoryName || 'Uncategorized'}
  </td>

  {/* Price */}
  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
      {product.salePrice || 'Uncategorized'}
  </td>

  {/* Status */}
  <td className="px-6 py-4 whitespace-nowrap">
    <span
      className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full ${
        product.isBestSeller
          ? 'bg-yellow-100 text-yellow-800'
          : 'bg-green-100 text-green-800'
      }`}
    >
      {product.isBestSeller ? 'Best Seller' : 'Active'}
    </span>
  </td>

  {/* Actions */}
  <td className="px-6 py-4 whitespace-nowrap text-sm">
 <button
    onClick={() => router.push(`/admin/products/${product.id}`)}
    className="text-green-600 hover:text-green-900"
  >
    <Pencil size={18} />
  </button>
  </td>
</tr>
  ))}
 </tbody>
 </table>
  </div>

              {/* Pagination */}
              <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200">
                <div className="flex-1 flex justify-between sm:hidden">
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 border rounded-md disabled:opacity-50"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page >= pagination.pages}
                    className="px-4 py-2 border rounded-md disabled:opacity-50"
                  >
                    Next
                  </button>
                </div>

                <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                  <div>
                    <p className="text-sm text-gray-700">
                      Showing{' '}
                      <span className="font-medium">
                        {(pagination.page - 1) * pagination.limit + 1}
                      </span>{' '}
                      to{' '}
                      <span className="font-medium">
                        {Math.min(pagination.page * pagination.limit, pagination.total)}
                      </span>{' '}
                      of <span className="font-medium">{pagination.total}</span> results
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-700">Rows per page:</span>
                    <select
                      value={pagination.limit}
                      onChange={(e) =>
                        setPagination((prev) => ({
                          ...prev,
                          limit: parseInt(e.target.value),
                          page: 1,
                        }))
                      }
                      className="border rounded px-3 py-1 text-sm"
                    >
                      <option value={10}>10</option>
                      <option value={20}>20</option>
                      <option value={50}>50</option>
                    </select>
                    <nav className="flex gap-1">
                      <button
                        onClick={() => handlePageChange(pagination.page - 1)}
                        disabled={pagination.page === 1}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                      >
                        ←
                      </button>
                      <span className="px-3 py-1 text-sm">
                        Page {pagination.page} of {pagination.pages}
                      </span>
                      <button
                        onClick={() => handlePageChange(pagination.page + 1)}
                        disabled={pagination.page >= pagination.pages}
                        className="px-3 py-1 border rounded disabled:opacity-50"
                      >
                        →
                      </button>
                    </nav>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}




