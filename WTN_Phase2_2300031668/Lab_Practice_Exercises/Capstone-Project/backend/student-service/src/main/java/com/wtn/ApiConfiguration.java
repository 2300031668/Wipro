package com.wtn;


import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.*;
import org.springframework.context.annotation.Configuration;
@Configuration
@OpenAPIDefinition(info=@Info(title="WTN Student Platform API",version="1"),security=@SecurityRequirement(name="bearer"))
@SecurityScheme(name="bearer",type=io.swagger.v3.oas.annotations.enums.SecuritySchemeType.HTTP,scheme="bearer",bearerFormat="JWT")
public class ApiConfiguration{}
