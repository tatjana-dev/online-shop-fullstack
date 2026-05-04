package com.example.backend.test;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class TestController {
    @GetMapping("/hello")
    public String test() {
        return "Hallo!";
    }

    @PostMapping("/echo")
    public String echo(@RequestBody String body) {
        return body;
    }
}
