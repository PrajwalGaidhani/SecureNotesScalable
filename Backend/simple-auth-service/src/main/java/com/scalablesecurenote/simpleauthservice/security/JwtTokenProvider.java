package com.scalablesecurenote.simpleauthservice.security;

import com.scalablesecurenote.simpleauthservice.dto.InternalUserAuthDTO;
import com.scalablesecurenote.simpleauthservice.model.JwtProperties;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.User;
import org.springframework.stereotype.Component;
import org.springframework.security.core.authority.SimpleGrantedAuthority;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.List;

@Slf4j
@RequiredArgsConstructor
@Component("jwtTokenProviderSecurity")
public class JwtTokenProvider {

    private final JwtProperties jwtProperties;

    private SecretKey getSigningKey() {
        return Keys.hmacShaKeyFor(jwtProperties.getSecret().getBytes(StandardCharsets.UTF_8));
    }

    public String generateAccessToken(InternalUserAuthDTO user) {

        Instant now = Instant.now();

        return Jwts.builder()
                .subject(user.getId().toString())
                .issuer(jwtProperties.getIssuer())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusMillis(jwtProperties.getAccessTokenExpiration())))
                .claim("email", user.getEmail())
                .claim("roles", user.getRoles())
                .signWith(getSigningKey(), Jwts.SIG.HS256)
                .compact();
    }
    // 🔐 VALIDATE TOKEN
    public boolean isValid(String token) {
        try {
            Jwts.parser()
                    .verifyWith(getSigningKey())
                    .build()
                    .parseSignedClaims(token);

            return true;
        } catch (JwtException e) {
            log.warn("Invalid JWT: {}", e.getMessage());
            return false;
        }
    }

    // 📦 Extract claims ONLY after validation
    public Claims getClaims(String token) {
        return Jwts.parser()
                .verifyWith(getSigningKey())
                .build()
                .parseClaimsJws(token)
                .getPayload();
    }

    public Authentication getAuthentication(String token) {
        Claims claims = getClaims(token);
        String email=claims.get("email", String.class);
        var authorities =
                ((List<String>) claims.get("roles"))
                        .stream()
                        .map(SimpleGrantedAuthority::new)
                        .toList();
        User principal = new User(
                email,
                "",
                authorities
        );


        return new UsernamePasswordAuthenticationToken(
                principal,
                token,
                authorities
        );
    }
}
