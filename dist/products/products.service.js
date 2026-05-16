"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
let ProductsService = class ProductsService {
    constructor() {
        this.categories = [
            'tops',
            'womens-dresses',
            'womens-shoes',
            'mens-shirts',
            'mens-shoes',
            'mens-watches',
            'womens-watches',
            'womens-bags',
            'womens-jewellery',
            'sunglasses',
        ];
    }
    async findAll(page = 1, limit = 10) {
        const { data } = await axios_1.default.get('https://dummyjson.com/products', {
            params: {
                limit: 100,
                select: 'title,price,discountPercentage,category,stock,thumbnail,rating',
            },
        });
        const products = data.products
            .filter((product) => this.categories.includes(product.category))
            .filter((product) => product.stock >= 10)
            .map((product) => (Object.assign(Object.assign({}, product), { discountPercentage: this.getDiscountPercentage(product.discountPercentage, product.category) })));
        const total = products.length;
        return {
            data: products.slice((page - 1) * limit, page * limit),
            page,
            total,
            pageCount: Math.ceil(total / limit),
        };
    }
    getDiscountPercentage(discountPercentage, category) {
        if (['mens-shoes', 'womens-shoes'].includes(category) &&
            discountPercentage > 15) {
            return 15;
        }
        return discountPercentage;
    }
};
ProductsService = __decorate([
    (0, common_1.Injectable)()
], ProductsService);
exports.ProductsService = ProductsService;
//# sourceMappingURL=products.service.js.map