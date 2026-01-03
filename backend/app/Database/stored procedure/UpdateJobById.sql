DELIMITER $$

DROP PROCEDURE IF EXISTS UpdateJobById $$

CREATE PROCEDURE UpdateJobById(
    IN p_j_id INT,
    IN p_job_title VARCHAR(255),    
    IN p_department VARCHAR(100),
    IN p_description TEXT,
    IN p_location VARCHAR(100),
    IN p_salary DECIMAL(10,2),
    IN p_vacancies INT
)
BEGIN
    UPDATE job_postings     
    SET 
        job_title = p_job_title,
        department = p_department,
        description = p_description,
        location = p_location,
        salary = p_salary,
        vacancies = p_vacancies
    WHERE job_id = p_j_id;
END $$

DELIMITER ;
