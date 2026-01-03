DROP PROCEDURE IF EXISTS InsertJobs;
DELIMITER //

CREATE PROCEDURE InsertJobs(
    IN p_hr_id INT,
    IN p_company_id INT,
    IN p_job_title VARCHAR(255),
    IN p_department VARCHAR(255),
    IN p_job_type VARCHAR(50),
    IN p_location VARCHAR255,
    IN p_description TEXT,
    IN p_salary VARCHAR(50),
    IN p_vacancies INT
)
BEGIN
    INSERT INTO job_postings (
        hr_id,
        company_id,
        job_title,
        department,
        job_type,
        location,
        description,
        salary,
        vacancies,
        created_at,
        updated_at
    ) VALUES (
        p_hr_id,
        p_company_id,
        p_job_title,
        p_department,
        p_job_type,
        p_location,
        p_description,
        p_salary,
        p_vacancies,
        NOW(),
        NOW()
    );
END;
//
DELIMITER ;
