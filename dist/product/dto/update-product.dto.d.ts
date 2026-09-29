import { StockStatus } from '@prisma/client';
declare class ProductImageUpdateDto {
    id?: string;
    originalUrl: string;
    altText?: string;
    sortOrder?: number;
    isPrimary?: boolean;
}
declare class ProductPricingUpdateDto {
    pricingGroupId: string;
    price: string;
    mrp?: string;
    discountPercent?: string;
    minQuantity?: number;
    maxQuantity?: number;
}
export declare class UpdateProductDto {
    sku?: string;
    name?: string;
    slug?: string;
    shortDescription?: string;
    description?: string;
    categoryId?: string;
    catalogueId?: string;
    sourceCatalogueId?: string;
    moq?: number;
    wholesalerMoq?: number;
    fixQty?: number;
    barcode?: string;
    material?: string;
    unit?: string;
    hsnCode?: string;
    weight?: number;
    taxPercent?: number;
    stockQuantity?: number;
    stockStatus?: StockStatus;
    allowBackorder?: boolean;
    expectedRestockDate?: string;
    tags?: string;
    productImage?: string;
    productPictureUrl?: string;
    productPrice?: number;
    discountedPrice?: number;
    taxType?: string;
    parentProductSku?: string;
    parentProductId?: string;
    privateNotes?: string;
    hasSize?: boolean;
    hasColor?: boolean;
    sizes?: any;
    colors?: any;
    isActive?: boolean;
    isFeatured?: boolean;
    sortOrder?: number;
    images?: ProductImageUpdateDto[];
    pricing?: ProductPricingUpdateDto[];
}
export {};
