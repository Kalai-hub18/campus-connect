CREATE TABLE IF NOT EXISTS companies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    hr_id INT NOT NULL,          -- HR who owns the company
    company_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_company_hr (hr_id, company_name),
    FOREIGN KEY (hr_id) REFERENCES users(id)
        ON DELETE CASCADE
        ON UPDATE CASCADE
);
