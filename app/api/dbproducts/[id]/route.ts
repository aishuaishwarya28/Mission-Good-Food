
// app/api/dbproducts/[id]/route.ts
// app/api/dbproducts/[id]/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// export const runtime = 'nodejs'; // ← THIS FIXES THE 405 ERROR

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;
  try {
    const product = await prisma.product.findFirst({
      where: { OR: [{ id }, { externalId: id }] },
    });
    if (!product) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

// export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
//   const { id } = params;
//   try {
//     const body = await request.json();
//     console.log('putbody=========>', body)
//     const updated = await prisma.product.updateMany({
//       where: { OR: [{ id }, { externalId: id }] },
//       data: body,
//     });
//     if (updated.count === 0) return NextResponse.json({ error: 'Not found' }, { status: 404 });
//     const product = await prisma.product.findFirst({
//       where: { OR: [{ id }, { externalId: id }] },
//     });
//     return NextResponse.json(product);
//   } catch (error) {
//     return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
//   }
// }



// app/api/dbproducts/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
// const Typesense = require('typesense');
import Typesense from 'typesense'
 // npm install typesense

const prisma = new PrismaClient();

export const runtime = 'nodejs';

// Initialize Typesense client (configure with your actual credentials)
const client = new Typesense.Client({
    nodes: [{
        host: 'typesense.exceloid.in',
        port: '8108',
        protocol: 'https'
    }],
    apiKey: 'exceloid-test-new',
    connectionTimeoutSeconds: 5
})

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params;

  try {
    const body = await request.json();
  

    // Update in Prisma
    const updatedResult = await prisma.product.updateMany({
      where: { OR: [{ id }, { externalId: id }] },
      data: body,
    });

    if (updatedResult.count === 0) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    // Fetch fresh updated product
    const updatedProduct = await prisma.product.findFirst({
      where: { OR: [{ id }, { externalId: id }] },
    });

    if (!updatedProduct) {
      return NextResponse.json({ error: 'Product not found after update' }, { status: 404 });
    }

    // === SYNC TO TYPESENSE ===
  // === SYNC TO TYPESENSE ===
// === SYNC TO TYPESENSE ===
try {
  const typesenseDoc = {
    id: updatedProduct.id, // Typesense document ID (required)

    // REQUIRED FIELDS (optional: false in schema)
    product_id: updatedProduct.id,
    value: updatedProduct.value || '',
    name: updatedProduct.name,
    name2: updatedProduct.name2 || '',
    sale_price: updatedProduct.salePrice,
    list_price: updatedProduct.listPrice?.toString() || '',
    brand: updatedProduct.brand || '',
    productCategoryId: updatedProduct.productCategoryId,
    product_category_name: updatedProduct.productCategoryName || '',

    // SEO FIELDS (optional: true but defined in schema → include to avoid issues)
    metaTitle: updatedProduct.metaTitle || '',
    metaDescription: updatedProduct.metaDescription || '',
    metaKeywords: updatedProduct.metaKeywords || '',

    // OTHER OPTIONAL BUT RECOMMENDED FIELDS
    externalId: updatedProduct.externalId,
    slug: updatedProduct.slug || '',
    image_url: updatedProduct.imageUrl || '',
    isbest_seller: updatedProduct.isBestSeller,
    upc: updatedProduct.upc || '',
    varientFlag: updatedProduct.varientFlag || 'N',
    returnable: updatedProduct.returnable,
    tax_rate: updatedProduct.taxRate?.toString() || '',
    promo_applicable: updatedProduct.promoApplicable || '',
    color_code: updatedProduct.colorCode || '',
    production_center: updatedProduct.productionCenter || '',
    shelf_life: updatedProduct.shelfLife || '',
    return_days: updatedProduct.returnDays || '',
    short_description: updatedProduct.shortDescription || '',
    parent_category: updatedProduct.parentCategory || '',
    parent_category_id: updatedProduct.parentCategoryId || '',
    parent_category_slug: updatedProduct.parentCategorySlug || '',
    category_slug: updatedProduct.categorySlug || '',
    brand_slug: updatedProduct.brandSlug || '',
    uom_name: updatedProduct.uomName || '',

    // COMPLEX FIELDS (auto type)
    images: updatedProduct.images || [],
    product_addons: updatedProduct.product_addons || [],
    variants: updatedProduct.variants || [],
    meta_data: updatedProduct.metaData || [],
    applicable_pricing_rules: updatedProduct.applicablePricingRules || [],
    product_attributes: updatedProduct.productAttributes || [],

    // CUSTOM SEARCHABLE FIELD
    addon_prices: (updatedProduct.product_addons || []).map((a: any) => ({
      name: a.name,
      price: a.price,
    })),
  };

  await client
    .collections('MGF_cw_commerce_product')
    .documents()
    .upsert(typesenseDoc);

  console.log('Successfully synced to Typesense:', typesenseDoc.id);
} catch (tsError: any) {
  console.error('Typesense sync failed:', tsError);
  if (tsError.httpBody) console.error('Typesense error details:', tsError.httpBody);
}

    return NextResponse.json(updatedProduct);
  } catch (error: any) {
    console.error('PUT error:', error);
    return NextResponse.json({ error: 'Failed to update product' }, { status: 500 });
  }
}

