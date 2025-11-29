// src/main/java/com/example/themodernshop/model/RegisterUser.java
package com.example.themodernshop.model;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class RegisterUser {

    @NotBlank @Size(min = 2, max = 50)
    private String firstname;

    @NotBlank @Size(min = 2, max = 50)
    private String lastname;

    @NotBlank @Email
    private String email;

    @NotBlank @Size(min = 3, max = 20)
    private String username;

    //@NotNull(message = "Date of birth is required")
    private LocalDate dateOfBirth;        // ← ADDED

    @NotBlank @Size(min = 6)
    private String password;

    @NotBlank
    private String confirmPassword;

    // === GETTERS & SETTERS ===
    public String getFirstname() { return firstname; }
    public void setFirstname(String firstname) { this.firstname = firstname; }

    public String getLastname() { return lastname; }
    public void setLastname(String lastname) { this.lastname = lastname; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public LocalDate getDateOfBirth() { return dateOfBirth; }
    public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getConfirmPassword() { return confirmPassword; }
    public void setConfirmPassword(String confirmPassword) { this.confirmPassword = confirmPassword; }
}