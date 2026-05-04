package com.example.backend.product;

import com.example.backend.product.dto.ProductCategoryResponse;
import com.example.backend.product.dto.ProductResponse;
import com.example.backend.product.dto.ProductsResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {
    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping
    public ProductsResponse getProducts(){
        return this.productService.getAllProducts();
    }

    @GetMapping("/categories")
    public List<ProductCategoryResponse> getProductCategories(){
        return this.productService.getProductCategories();
    }

    @GetMapping("/{id}")
    public ProductResponse getProduct(@PathVariable Long id){
        return this.productService.getProductById(id);
    }

    @GetMapping("/category/{slug}")
    public ProductsResponse getProductsByCategory(@PathVariable String slug){
        return this.productService.getProductsByCategory(slug);
    }



}
