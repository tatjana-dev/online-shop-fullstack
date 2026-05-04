package com.example.backend.product;

import com.example.backend.product.dto.dummyjson.DummyJsonProduct;
import com.example.backend.product.dto.dummyjson.DummyJsonProductsResponse;
import com.example.backend.product.entity.Product;
import com.example.backend.product.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import java.util.List;

@Component
public class ProductSeeder implements CommandLineRunner {

    private final ProductRepository productRepository;


    public ProductSeeder(ProductRepository productRepository) {
        this.productRepository = productRepository;

    }

    @Override
    public void run(String... args){
        loadProducts();
    }

    private void loadProducts() {

        if (productRepository.count() > 0) {
            return;
        }

        RestClient restClient = RestClient.create();

        DummyJsonProductsResponse response = restClient.get()
                .uri("https://dummyjson.com/products?limit=0")
                .retrieve()
                .body(DummyJsonProductsResponse.class);

        List<Product> products = response.products()
                .stream()
                .map(product -> this.mapToProductEntity(product))
                .toList();

        productRepository.saveAll(products);

    }

    private Product mapToProductEntity(DummyJsonProduct productResponse) {
        return new Product(
                productResponse.title(),
                productResponse.description(),
                productResponse.price(),
                productResponse.discountPercentage(),
                productResponse.rating(),
                productResponse.stock(),
                productResponse.brand(),
                //CategoryName
                this.createCategoryName(productResponse.category()),
                //CategorySlug
                productResponse.category(),
                productResponse.thumbnail());
    }

    private String createCategoryName(String categorySlug){
        String[] words = categorySlug.split("-");
        String categoryName = "";

        for (String word : words) {
            categoryName += word + " ";
        }

        return categoryName.trim();
    }

}
