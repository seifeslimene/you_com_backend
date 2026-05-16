import { FindAllProductsQueryDto } from './dto/find-all-products.dto';
import { ProductsService } from './products.service';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    findAll(query: FindAllProductsQueryDto): Promise<{
        data: any;
        page: number;
        total: any;
        pageCount: number;
    }>;
}
