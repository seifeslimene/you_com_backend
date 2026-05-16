export declare class ProductsService {
    readonly categories: string[];
    findAll(page?: number, limit?: number): Promise<{
        data: any;
        page: number;
        total: any;
        pageCount: number;
    }>;
    private getDiscountPercentage;
}
