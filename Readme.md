# 📝 Secure Microservices Note-Taking App

A robust, enterprise-style note-taking application built using a **Microservices Architecture**. This project demonstrates how to decouple user management, security, and core business logic into independent, scalable services.

---

## 📖 Project Overview

Modern applications need to be scalable and secure. This project splits the traditional "monolith" into focused services:

- **Secure Auth:** Centralized authentication using **JWT (JSON Web Tokens)** to ensure data privacy.
- **User Management:** Dedicated service for handling user profiles and registration logic.
- **Note Engine:** A high-performance CRUD service for managing personal notes.
- **Reactive UI:** A modern, responsive React frontend that communicates with the backend via REST APIs.

---

## 🏗 System Architecture

The application is structured as a **Monorepo** for easier development and version tracking:

| Component           | Technology  | Description                                            |
| :------------------ | :---------- | :----------------------------------------------------- |
| **`frontend/`**     | React.js    | The user interface built with modern hooks and Axios.  |
| **`auth-service/`** | Spring Boot | Handles login, token generation, and security filters. |
| **`user-service/`** | Spring Boot | Manages user data and persistence.                     |
| **`note-service/`** | Spring Boot | Core logic for creating, reading, and editing notes.   |

---


