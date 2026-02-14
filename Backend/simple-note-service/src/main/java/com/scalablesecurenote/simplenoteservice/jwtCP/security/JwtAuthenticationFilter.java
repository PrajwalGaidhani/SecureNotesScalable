package com.scalablesecurenote.simplenoteservice.jwtCP.security;


import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
@Slf4j
@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    public final JwtTokenProvider jwtTokenProvider;

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {

        String path = request.getServletPath();
        log.info("Processing request for: {}", path);

        // 1. Skip filter for public endpoints to avoid unnecessary parsing
//        if (path.startsWith("/auth/login") || path.startsWith("/auth/signup")) {
//            filterChain.doFilter(request, response);
//            return;
//        }

        String header = request.getHeader("Authorization");

        if (header != null && header.startsWith("Bearer ")) {
            // substring(7) is correct for "Bearer ",
            // but let's be extra safe and trim whitespace.
            String token = header.substring(7).trim();

            try {
                if (jwtTokenProvider.isValid(token)) {
                    Authentication auth = jwtTokenProvider.getAuthentication(token);
                    SecurityContextHolder.getContext().setAuthentication(auth);
                    log.info("Authentication set for user: {}", auth.getName());
                    log.info("Extracted Token: '{}'", token); // Verify this is JUST the string
                } else {
                    log.warn("Invalid JWT token received for path: {}", path);
                    // Don't sendError here; let the SecurityConfig handle 401/403
                }
            } catch (Exception e) {
                log.error("Could not set user authentication in security context", e);
                // If the token is totally malformed, we just don't set the Authentication.
                // SecurityContext remains null, and the Interceptor will block it later.
            }
        }

        // 2. ALWAYS continue the chain.
        // Spring Security will check if the context is authenticated based on your Config.
        filterChain.doFilter(request, response);
    }
}