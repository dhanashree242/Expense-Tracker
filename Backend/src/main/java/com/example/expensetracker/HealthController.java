package com.example.expensetracker;

import java.util.Map;
import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;

import com.example.expensetracker.repository.ExpenseRepository;
import org.springframework.web.bind.annotation.CrossOrigin;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class HealthController {

    private final ExpenseRepository expenseRepository;

    public HealthController(ExpenseRepository expenseRepository) {
        this.expenseRepository = expenseRepository;
    }

    @GetMapping("/api/health")
    public String healthCheck() {
        return "Expense Tracker API is running!";
    }

    @GetMapping("/api/info")
    public Map<String, String> getprojectInfo() {
        return Map.of(
            "project", "Expense Tracker",
            "status", "In Progress",
            "backend", "Springboot"
        );
    }

    @GetMapping("/api/welcome")
    public String welcome() {
        return "welcome to expense tracker!";
    }

    @GetMapping("/api/expenses")
    public List<Expense> getexpenses() {
        return expenseRepository.findAll();
    }
    @PostMapping("/api/expenses")
public Expense addExpense(@RequestBody Expense expense) {
    return expenseRepository.save(expense);
}
@PutMapping("/api/expenses/{id}")
public Expense updateExpense(@PathVariable Long id, @RequestBody Expense updatedExpense) {

    Expense existingExpense = expenseRepository.findById(id).orElseThrow();

    existingExpense.setDescription(updatedExpense.getDescription());
    existingExpense.setAmount(updatedExpense.getAmount());
    existingExpense.setCategory(updatedExpense.getCategory());
    existingExpense.setDate(updatedExpense.getDate());

    return expenseRepository.save(existingExpense);
}
@DeleteMapping("/api/expenses/{id}")
public String deleteExpense(@PathVariable Long id) {

    expenseRepository.deleteById(id);

    return "Expense deleted successfully!";
}
}
