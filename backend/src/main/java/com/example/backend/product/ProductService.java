package com.example.backend.product;

import com.example.backend.common.exception.ResourceNotFoundException;
import com.example.backend.product.dto.ProductCategoryResponse;
import com.example.backend.product.dto.ProductResponse;
import com.example.backend.product.dto.ProductsResponse;
import com.example.backend.product.entity.Product;
import com.example.backend.product.entity.ProductImage;
import com.example.backend.product.repository.ProductRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

@Service
public class ProductService {
    private final ProductRepository productRepository;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public ProductsResponse getAllProducts() {
        List<ProductResponse> products = productRepository.findAll().stream()
                .map(product -> this.mapToResponse(product))
                .toList();

        return new ProductsResponse(products, products.size());
    }

    public ProductResponse getProductById(Long id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));

        return this.mapToResponse(product);
    }

    public ProductsResponse getProductsByCategory(String categorySlug) {
        List<ProductResponse> products = productRepository.findByCategorySlug(categorySlug).stream()
                .map(product -> this.mapToResponse(product))
                .toList();

        return new ProductsResponse(products, products.size());
    }

    public List<ProductCategoryResponse> getProductCategories(){

        Map<String, ProductCategoryResponse> map = new HashMap<>();

        List<Product> products = productRepository.findAll();

        for (Product product : products) {
            ProductCategoryResponse dto = new ProductCategoryResponse(product.getCategorySlug(), product.getCategoryName());
            map.putIfAbsent(product.getCategorySlug(), dto);
        }

        return new ArrayList<>(map.values())
                .stream()
                .sorted((a, b) -> a.name().compareToIgnoreCase(b.name()))
                .toList();


        /*

       //STREAM Alternative
        return productRepository.findAll().stream()
                .map(product -> new ProductCategoryResponse(
                        product.getCategorySlug(),
                        product.getCategoryName()
                ))
                .collect(Collectors.toMap(ProductCategoryResponse::slug, Function.identity(), (existing, duplicate) -> existing))
                .values()
                .stream()
                .toList();

         */
    }

    private ProductResponse mapToResponse(Product product) {

        List<String> images = product.getImages().stream()
                .sorted((a, b) -> a.getPosition().compareTo((b.getPosition())))
                .map(ProductImage::getImageUrl)
                .toList();

        return new ProductResponse(
                product.getId(),
                product.getTitle(),
                product.getDescription(),
                product.getPrice(),
                product.getDiscountPercentage(),
                product.getRating(),
                product.getStock(),
                product.getBrand(),
                product.getCategorySlug(),
                product.getCategoryName(),
                product.getThumbnail(),
                images,
                product.getReviewCount(),
                product.getAvailabilityStatus(),
                product.getShippingInformation(),
                product.getWarrantyInformation(),
                product.getReturnPolicy()
        );
    }
}
