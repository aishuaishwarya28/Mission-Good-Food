
// app/api/dbproducts/route.ts
// import { NextRequest, NextResponse } from 'next/server';
// import { PrismaClient } from '@prisma/client';

// const prisma = new PrismaClient();

// // GET: List products (with optional search and pagination)
// export async function GET(request: NextRequest) {
//   const { searchParams } = new URL(request.url);
//   const search = searchParams.get('search');
//   const page = parseInt(searchParams.get('page') || '1');
//   const limit = parseInt(searchParams.get('limit') || '10');
//   const skip = (page - 1) * limit;

//   try {
//     const where = search
//       ? {
//           OR: [
//             { name: { contains: search, mode: 'insensitive' } },
//             { upc: { contains: search, mode: 'insensitive' } },
//             { brand: { contains: search, mode: 'insensitive' } },
//             { value: { contains: search, mode: 'insensitive' } },
//           ],
//         }
//       : {};

//     const [products, total] = await Promise.all([
//       prisma.product.findMany({
//         where,
//         skip,
//         take: limit,
//         orderBy: { createdAt: 'desc' },
//         select: {
//           id: true,
//           externalId: true,
//           name: true,
//           name2: true,
//           slug: true,
//           imageUrl: true,
//           salePrice: true,
//           listPrice: true,
//           isBestSeller: true,
//           brand: true,
//           upc: true,
//           productCategoryName: true,
//           varientFlag: true,
//           createdAt: true,
//           updatedAt: true,
//         },
//       }),
//       prisma.product.count({ where }),
//     ]);

//     return NextResponse.json({
//       products,
//       pagination: {
//         page,
//         limit,
//         total,
//         pages: Math.ceil(total / limit),
//       },
//     });
//   } catch (error) {
//     console.error('GET products error:', error);
//     return NextResponse.json(
//       { error: 'Failed to fetch products' },
//       { status: 500 }
//     );
//   }
// }

// // POST: Create a new product
// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();

//     // Basic validation
//     if (!body.name) {
//       return NextResponse.json(
//         { error: 'Name is required' },
//         { status: 400 }
//       );
//     }

//     const product = await prisma.product.create({
//       data: {
//         externalId: body.externalId || null,
//         value: body.value,
//         name: body.name,
//         name2: body.name2,
//         description: body.description,
//         shortDescription: body.shortDescription,
//         slug: body.slug,
//         categorySlug: body.categorySlug,
//         brandSlug: body.brandSlug,
//         parentCategorySlug: body.parentCategorySlug,
//         imageUrl: body.imageUrl,

//         salePrice: body.salePrice ? parseFloat(body.salePrice) : 0,
//         listPrice: body.listPrice ? parseFloat(body.listPrice) : 0,
//         taxRate: body.taxRate ? parseInt(body.taxRate) : null,
//         isBestSeller: body.isBestSeller || false,
//         promoApplicable: body.promoApplicable,
//         colorCode: body.colorCode,
//         productionCenter: body.productionCenter,

//         upc: body.upc,
//         uomName: body.uomName,
//         returnable: body.returnable || false,
//         returnDays: body.returnDays,
//         shelfLife: body.shelfLife,

//         productCategoryName: body.productCategoryName,
//         productCategoryId: body.productCategoryId,
//         parentCategory: body.parentCategory,
//         parentCategoryId: body.parentCategoryId,
//         brand: body.brand,
//         varientFlag: body.varientFlag || 'N',

//         metaTitle: body.metaTitle,
//         metaDescription: body.metaDescription,
//         metaKeywords: body.metaKeywords,

//         images: body.images || null,
//         addons: body.addons || null,
//         attributes: body.attributes || null,
//         variants: body.variants || null,
//         metaData: body.metaData || null,
//         applicablePricingRules: body.applicablePricingRules || null,
//       },
//     });

//     return NextResponse.json(product, { status: 201 });
//   } catch (error: any) {
//     console.error('POST product error:', error);

//     if (error.code === 'P2002') {
//       return NextResponse.json(
//         { error: 'Product with this externalId already exists' },
//         { status: 409 }
//       );
//     }

//     return NextResponse.json(
//       { error: 'Failed to create product' },
//       { status: 500 }
//     );
//   }
// }




// app/api/dbproducts/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// GET: List products (with optional search and pagination)
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get('search');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '10');
  const skip = (page - 1) * limit;

  try {
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { upc: { contains: search, mode: 'insensitive' } },
            { brand: { contains: search, mode: 'insensitive' } },
            { value: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          externalId: true,
          name: true,
          name2: true,
          slug: true,
          imageUrl: true,
          salePrice: true,
          listPrice: true,
          isBestSeller: true,
          brand: true,
          upc: true,
          productCategoryName: true,
          varientFlag: true,
          createdAt: true,
          updatedAt: true,
        },
      }),
      prisma.product.count({ where }),
    ]);

    return NextResponse.json({
      products,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('GET products error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

// POST: Create a new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Basic validation
    if (!body.name) {
      return NextResponse.json(
        { error: 'Name is required' },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        externalId: body.externalId || null,
        value: body.value,
        name: body.name,
        name2: body.name2,
        description: body.description,
        shortDescription: body.shortDescription,
        slug: body.slug,
        categorySlug: body.categorySlug,
        brandSlug: body.brandSlug,
        parentCategorySlug: body.parentCategorySlug,
        imageUrl: body.imageUrl,

        salePrice: body.salePrice ? parseFloat(body.salePrice) : 0,
        listPrice: body.listPrice ? parseFloat(body.listPrice) : 0,
        taxRate: body.taxRate ? parseInt(body.taxRate) : null,
        isBestSeller: body.isBestSeller || false,
        promoApplicable: body.promoApplicable,
        colorCode: body.colorCode,
        productionCenter: body.productionCenter,

        upc: body.upc,
        uomName: body.uomName,
        returnable: body.returnable || false,
        returnDays: body.returnDays,
        shelfLife: body.shelfLife,

        productCategoryName: body.productCategoryName,
        productCategoryId: body.productCategoryId,
        parentCategory: body.parentCategory,
        parentCategoryId: body.parentCategoryId,
        brand: body.brand,
        varientFlag: body.varientFlag || 'N',

        metaTitle: body.metaTitle,
        metaDescription: body.metaDescription,
        metaKeywords: body.metaKeywords,

        images: body.images || null,
        addons: body.addons || null,
        attributes: body.attributes || null,
        variants: body.variants || null,
        metaData: body.metaData || null,
        applicablePricingRules: body.applicablePricingRules || null,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: any) {
    console.error('POST product error:', error);

    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Product with this externalId already exists' },
        { status: 409 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}

// ← CRITICAL FIX: Force Node.js runtime (Prisma does not work on Edge)
export const runtime = 'nodejs';