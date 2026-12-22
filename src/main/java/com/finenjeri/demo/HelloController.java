package com.finenjeri.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController // SHOWS THE CLASS ANSWERS WEB REQUESTS
public class HelloController {
    
    @GetMapping("/hello") // THIS METHOD RUNS AFTER SOMEONE VISITS /HELLO
    public String hello(){
        return "Merry Christmas!!";
    }
}
