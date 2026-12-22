package com.finenjeri.demo;

import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
public class WishController {
    
    @PostMapping("/api/unlock")
    public ResponseEntity<?> unlock(@RequestBody Map<String, String> body){
        if (!"290426".equals(body.get("password"))){
            return ResponseEntity.status(401).build(); // if pin is wrong change the temp on script
        }
        return ResponseEntity.ok(List.of(
            "Merry Christmas Princess.",
            "May your days be full of Joy",
            "I'm wishing you love, today and always"
        ));
    }
}
