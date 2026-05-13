


// app/api/sync-products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';
import { Prisma, PrismaClient } from '@prisma/client'; // ← NEW: Import PrismaClient

// ← NEW: Create a singleton PrismaClient instance (safe for serverless)
const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

 

  // Extract query parameters
  const businessunit = searchParams.get('business_unit') || '';
  const lastsyncdate = searchParams.get('last_sync_date') || '';
  const limit = parseInt(searchParams.get('limit') || '30', 10);
  const from = parseInt(searchParams.get('from') || '1', 10);
  const catalogueId = searchParams.get('catalogueId') || null;
  const siteName = searchParams.get('site_name'); // optional

 

  // Basic validation
  if (!businessunit) {
    return NextResponse.json(
      { error: 'Bad Request', message: 'business_unit is required' },
      { status: 400 }
    );
  }

  try {
    const graphqlQuery = `query {
      getProducts3(bUnit:"${businessunit}", lastSyncTime: "${lastsyncdate}", from: ${from}, limit: ${limit}) {
        mProductId
        csClientId
        csBunitId
        created
        createdby
        updated
        isactive
        updatedby
        sunitprice
        slistprice
        onhandQty
        description
        isVirtual
        isBestSeller
        cTaxId
        taxRate
        isPromoApplicable   
        isavailable
        ismonday 
        istuesday
        iswednesday
        isthursday
        isfriday 
        issaturday
        issunday    
        colorcode
        productionCenter
        cwrMenuTimeslot{
          cwrMenuTimeslotId
          name
          startTime
          endTime   
        }
        mProduct{
          productSlug
          categorySlug
          brandSlug
          parentCategroySlug
          parentCategory
          parentCategoryId
          value
          name
          csTaxcategoryId
          mProductCategoryId
          productCategoryName
          csUomId
          uomName
          upc
          batchedProduct
          isManualQty
          isDecimal
          imageurl
          shortDescription
          hsncode
          returnable
          returnDays
          description
          batchedForSale
          batchedForStock
          multiPrice
          shelfLife
          name2
          isBag
          productSegment
          taxCategory{
            csTaxcategoryID
            name
            overRideTax
            overRideCondition
            contraTaxCategoryId
            contraTaxCategory {
              contraTaxCategoryName
              contraTaxId
              contraTaxName
              contraRate
            }
          }
          mBatch{
            mBatchId
            batchno
            upc
            price
            startdate
            enddate
            life
            description
          }
          productGroup{
            mProductGroupId
            name
            value
            description
          }
          productAddons{
            mProductAddOnId
            name
            price
            mAddonGroup{
              mAddonGroupId
              name
              maxqty
              minqty
              type
            }
            mAddonProduct{
              mProductId
              name
            }
          }
          productAttributes{
            mProductAttributeId
            value
            mAttributeGroup{
              mAttributeGroupId
              name
            }
            mAttribute{
              mAttributeId
              name
            }
          }
          productManufacturer{
            mProductManufacturerId
            name
            value
            description    
          }
          productBrand{
            brandId
            name
            value
            description 
          }
          variants {
            mProductId
            name
            value
            upc
            description
            salePrice
            listPrice
            imageurl
            uomName
            images{
              imageurl
              label
            }
            productAttributes{
              mProductAttributeId
              value
              mAttribute{
                mAttributeId
                name
              }
            }
          }
          images{
            imageurl
            label
          }
          metaData{
            key
            value
          }
        }
      }

      getPricingRules(catalogueId: ${catalogueId === null ? 'null' : `"${catalogueId}"`}) {
        mPricingrulesId
        csClientId
        csBunitId
        created
        createdBy
        updated
        updatedBy
        type
        discountType
        name
        printedName
        description
        startDate
        endDate
        nextRule
        percentageDiscount
        amountDiscount
        minimumQty
        maximumQty
        xQty
        yQty  
        billAmount
        maxBillAmount
        cwrSaletypeId
        fixedUnitPrice
        timeSpecific
        starttime
        endtime
        monday
        tuesday
        wednesday
        thursday
        friday
        saturday
        sunday
        status
        iscoupon
        giftVoucherType
        issueGiftVoucher
        manualDiscount
        excludeProductCategories
        excludeProducts
        excludeB2CCustomers
        excludeBrands
        excludeCustomers
        excludeCustomerCategory
        excludeB2CSegment
        priority
        mPricingXProducts {
          mPricingXProductId
          line
          mProductId
          mBatchId
          isFree
          quantity
          name
        }
        mPricingYProducts {
          mPricingYProductId
          line
          mProductId
        }
        mPricingCcategories {
          mPricingCcategoryId
          line
          sCustomerCategoryId
        }
        mPricingPcategories {
          mPricingPcategoryId
          line
          mProductCategoryId
          name
        }
        mPricingBrands {
          mPricingBrandId
          line
          mBrandId
          name
        }
        mPricingBUnits {
          mPricingBUnitId
          line
          mBunitPricingId
          name
        }
        mPricingQuantities {
          mPricingQuantityId
          line
          quantity
          discountValue
        }
        mPricingB2CCustomers {
          mPricingB2cCustomerId
          lineno
          b2cCustomerId
          name
        }
        mPricingB2CCustomerSegments {
          mPricingB2CSegmentId
          lineNo
          cwrB2CCustomerSegmentId
          name
        }
        mPricingExpiryDiscount {
          rangeFrom
          rangeTo
          discountPercentage
          mProductId
        }
      }
    }`;

    const response = await axios.post(
      process.env.DBSYNC_URL!,
      { query: graphqlQuery },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.API_KEY,
        },
      }
    );

    if (response.status !== 200) {
      return NextResponse.json(
        { error: 'Upstream API Error', message: 'Failed to fetch data' },
        { status: response.status === 500 ? 502 : response.status }
      );
    }

    const data = response.data?.data;
    const products = data?.getProducts3 || [];
    const pricingRules = data?.getPricingRules || [];

    // Process pricing rules (unchanged from your original code)
    const processedPricingRules = pricingRules.map((rule: any) => {
      const daysArray = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"]
        .filter((day) => rule[day] === "Y")
        .map((day) => day.charAt(0).toUpperCase() + day.slice(1));

      return {
        applicable_days: daysArray,
        relatedProducts: (rule.mPricingXProducts || []).map((related: any) => ({
          isFree: related.isFree,
          quantity: related.quantity,
          productId: related.mProductId,
          productIdentifier: related.name,
        })),
        categories: (rule.mPricingPcategories || []).map((category: any) => ({
          categoryId: category.mProductCategoryId,
          name: category.name,
        })),
        brands: (rule.mPricingBrands || []).map((brand: any) => ({
          brandId: brand.mBrandId,
          name: brand.name,
        })),
      };
    });

    // Collect variant product IDs
    const variantProductIds = new Set<string>();
    products.forEach((product: any) => {
      product?.mProduct?.variants?.forEach((variant: any) => {
        if (variant.mProductId) variantProductIds.add(variant.mProductId);
      });
    });

    // Process products and attach pricing rules (unchanged logic)
    const productsWithPricingRules = products.map((product: any) => {
      const mProduct = product.mProduct || {};

      const matchedRules = processedPricingRules
        .map((rule: any) => {
          let isMatch = false;
          const matchDetails: any = {};

          const related = rule.relatedProducts.filter(
            (rp: any) => rp.productId === product.mProductId
          );
          if (related.length > 0) {
            isMatch = true;
            matchDetails.relatedProducts = related;
          }

          const catMatch = rule.categories.filter(
            (cat: any) => cat.categoryId === mProduct.mProductCategoryId
          );
          if (catMatch.length > 0) {
            isMatch = true;
            matchDetails.matchedCategories = catMatch;
          }

          const brandMatch = rule.brands.filter(
            (brand: any) => brand.name === mProduct.productBrand?.name
          );
          if (brandMatch.length > 0) {
            isMatch = true;
            matchDetails.matchedBrands = brandMatch;
          }

          return isMatch
            ? {
                ...rule,
                ...matchDetails,
                matchType: {
                  byProduct: related.length > 0,
                  byCategory: catMatch.length > 0,
                  byBrand: brandMatch.length > 0,
                },
              }
            : null;
        })
        .filter(Boolean);

      return {
        id: product.mProductId,
        product_id: product.mProductId,
        sale_price: product.sunitprice || "",
        list_price: product.slistprice || "",
        isbest_seller: product.isBestSeller || false,
        description: product.description || "",
        tax_rate: product.taxRate || "",
        promo_applicable: product.isPromoApplicable || "",
        color_code: product.colorcode || "",
        production_center: product.productionCenter || "",
        value: mProduct.value || "",
        name: mProduct.name || "",
        product_category_name: mProduct.productCategoryName || "",
        parent_category: mProduct.parentCategory || "",
        slug: mProduct.productSlug || "",
        category_slug: mProduct.categorySlug || "",
        brand_slug: mProduct.brandSlug || "",
        parent_category_slug: mProduct.parentCategroySlug || "",
        parent_category_id: mProduct.parentCategoryId || "",
        productCategoryId: mProduct.mProductCategoryId || "",
        uom_name: mProduct.uomName || "",
        upc: mProduct.upc || "",
        image_url: mProduct.imageurl || "",
        short_description: mProduct.shortDescription || "",
        returnable: mProduct.returnable || "",
        return_days: mProduct.returnDays || "",
        shelf_life: mProduct.shelfLife || "",
        name2: mProduct.name2 || "",
        product_addons: mProduct.productAddons || [],
        product_attributes: mProduct.productAttributes || [],
        brand: mProduct.productBrand?.name || "",
        variants: mProduct.variants || [],
        images: mProduct.images || [],
        meta_data: mProduct.metaData || [],
        varientFlag: variantProductIds.has(product.mProductId) ? 'Y' : 'N',
        applicable_pricing_rules: matchedRules,
      };
    });

    // ← NEW: INSERT OR UPDATE PRODUCTS INTO DATABASE
    const upsertPromises = productsWithPricingRules.map(async (prod: { product_id: any; value: any; name: any; name2: any; description: any; short_description: any; slug: any; category_slug: any; brand_slug: any; parent_category_slug: any; image_url: any; sale_price: Prisma.Decimal.Value; list_price: Prisma.Decimal.Value; tax_rate: string; isbest_seller: any; promo_applicable: any; color_code: any; production_center: any; upc: any; uom_name: any; returnable: string | boolean; return_days: any; shelf_life: any; product_category_name: any; productCategoryId: any; parent_category: any; parent_category_id: any; brand: any; varientFlag: any; images: string | any[]; product_addons: string | any[]; product_attributes: string | any[]; variants: string | any[]; meta_data: string | any[]; applicable_pricing_rules: string | any[]; }) => {
      return prisma.product.upsert({
        where: { externalId: prod.product_id },
        update: {
          value: prod.value || null,
          name: prod.name,
          name2: prod.name2 || null,
          description: prod.description || null,
          shortDescription: prod.short_description || null,
          slug: prod.slug || null,
          categorySlug: prod.category_slug || null,
          brandSlug: prod.brand_slug || null,
          parentCategorySlug: prod.parent_category_slug || null,
          imageUrl: prod.image_url || null,

          salePrice: prod.sale_price ? new Prisma.Decimal(prod.sale_price) : new Prisma.Decimal(0),
          listPrice: prod.list_price ? new Prisma.Decimal(prod.list_price) : new Prisma.Decimal(0),
          taxRate: prod.tax_rate ? parseInt(prod.tax_rate, 10) : null,
          isBestSeller: prod.isbest_seller,
          promoApplicable: prod.promo_applicable || null,
          colorCode: prod.color_code || null,
          productionCenter: prod.production_center || null,

          upc: prod.upc || null,
          uomName: prod.uom_name || null,
          returnable: prod.returnable === 'Y' || prod.returnable === true,
          returnDays: prod.return_days || null,
          shelfLife: prod.shelf_life || null,

          productCategoryName: prod.product_category_name || null,
          productCategoryId: prod.productCategoryId || null,
          parentCategory: prod.parent_category || null,
          parentCategoryId: prod.parent_category_id || null,
          brand: prod.brand || null,
          varientFlag: prod.varientFlag,

          // images: prod.images.length > 0 ? prod.images : null,
          // addons: prod.product_addons.length > 0 ? prod.product_addons : null,
          // attributes: prod.product_attributes.length > 0 ? prod.product_attributes : null,
          // variants: prod.variants.length > 0 ? prod.variants : null,
          // metaData: prod.meta_data.length > 0 ? prod.meta_data : null,
          // applicablePricingRules: prod.applicable_pricing_rules.length > 0 ? prod.applicable_pricing_rules : null,
        },
        create: {
          externalId: prod.product_id,
          value: prod.value || null,
          name: prod.name,
          name2: prod.name2 || null,
          description: prod.description || null,
          shortDescription: prod.short_description || null,
          slug: prod.slug || null,
          categorySlug: prod.category_slug || null,
          brandSlug: prod.brand_slug || null,
          parentCategorySlug: prod.parent_category_slug || null,
          imageUrl: prod.image_url || null,

          salePrice: prod.sale_price ? new Prisma.Decimal(prod.sale_price) : new Prisma.Decimal(0),
          listPrice: prod.list_price ? new Prisma.Decimal(prod.list_price) : new Prisma.Decimal(0),
          taxRate: prod.tax_rate ? parseInt(prod.tax_rate, 10) : null,
          isBestSeller: prod.isbest_seller,
          promoApplicable: prod.promo_applicable || null,
          colorCode: prod.color_code || null,
          productionCenter: prod.production_center || null,

          upc: prod.upc || null,
          uomName: prod.uom_name || null,
          returnable: prod.returnable === 'Y' || prod.returnable === true,
          returnDays: prod.return_days || null,
          shelfLife: prod.shelf_life || null,

          productCategoryName: prod.product_category_name || null,
          productCategoryId: prod.productCategoryId || null,
          parentCategory: prod.parent_category || null,
          parentCategoryId: prod.parent_category_id || null,
          brand: prod.brand || null,
          varientFlag: prod.varientFlag,

          images: prod.images.length > 0 ? prod.images : null,
          addons: prod.product_addons.length > 0 ? prod.product_addons : null,
          attributes: prod.product_attributes.length > 0 ? prod.product_attributes : null,
          variants: prod.variants.length > 0 ? prod.variants : null,
          metaData: prod.meta_data.length > 0 ? prod.meta_data : null,
          applicablePricingRules: prod.applicable_pricing_rules.length > 0 ? prod.applicable_pricing_rules : null,
        },
      });
    });

    await Promise.all(upsertPromises);

   

    // ← MODIFIED: Added success message in response
    return NextResponse.json({
      products: productsWithPricingRules,
      products_count: productsWithPricingRules.length,
      message: 'Products synced and saved to database successfully',
    });

  } catch (error: any) {
    console.error('Sync Products Error:', error);
    return NextResponse.json(
      {
        error: 'Internal Server Error',
        message: error.message || 'Failed to sync products',
      },
      { status: 500 }
    );
  } finally {
    // ← NEW: Always disconnect Prisma client
    await prisma.$disconnect();
  }
}

// ← NEW: Force Node.js runtime (Prisma doesn't work on Edge)
export const runtime = 'nodejs';