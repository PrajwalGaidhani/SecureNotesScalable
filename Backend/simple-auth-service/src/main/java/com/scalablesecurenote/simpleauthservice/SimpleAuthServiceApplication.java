package com.scalablesecurenote.simpleauthservice;

import com.scalablesecurenote.simpleauthservice.model.JwtProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(JwtProperties.class)
public class SimpleAuthServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(SimpleAuthServiceApplication.class, args);
    }

}
