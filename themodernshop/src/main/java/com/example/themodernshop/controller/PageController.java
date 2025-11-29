package com.example.themodernshop.controller;

import com.example.themodernshop.model.RegisterUser;
import com.example.themodernshop.model.User;
import com.example.themodernshop.repository.UserRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;

@Controller
public class PageController {

    @Autowired private UserRepository userRepo;
    @Autowired private PasswordEncoder passwordEncoder;

    @GetMapping({"/", "/index"}) public String home() { return "index"; }
    @GetMapping("/shop")         public String shop() { return "shop"; }
    @GetMapping("/about")        public String about() { return "about"; }
    @GetMapping("/checkout")     public String checkout() { return "checkout"; }
    @GetMapping("/login")        public String login() { return "login"; }

    @GetMapping("/register")
    public String registerForm(Model model) {
        // This prevents the 500 error 100%
        if (!model.containsAttribute("user")) {
            RegisterUser user = new RegisterUser();
            user.setDateOfBirth(LocalDate.of(2000, 1, 1)); // any date
            model.addAttribute("user", user);
        }
        return "register";
    }

    @PostMapping("/register")
    public String register(@Valid @ModelAttribute("user") RegisterUser form,
                           BindingResult result, Model model) {
        if (result.hasErrors()) return "register";

        if (!form.getPassword().equals(form.getConfirmPassword())) {
            model.addAttribute("error", "Passwords do not match!");
            return "register";
        }

        if (form.getDateOfBirth() != null &&
            form.getDateOfBirth().isAfter(LocalDate.now().minusYears(13))) {
            model.addAttribute("error", "You must be at least 13 years old.");
            return "register";
        }

        if (userRepo.findByUsername(form.getUsername()).isPresent()) {
            model.addAttribute("error", "Username already taken.");
            return "register";
        }
        if (userRepo.findByEmail(form.getEmail()).isPresent()) {
            model.addAttribute("error", "Email already registered.");
            return "register";
        }

        User user = new User();
        user.setFirstname(form.getFirstname());
        user.setLastname(form.getLastname());
        user.setDateOfBirth(form.getDateOfBirth());
        user.setEmail(form.getEmail());
        user.setUsername(form.getUsername());
        user.setPassword(passwordEncoder.encode(form.getPassword()));
        userRepo.save(user);

        return "redirect:/login?registered";
    }
}