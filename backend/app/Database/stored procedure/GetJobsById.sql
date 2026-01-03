DELIMITER $$

DROP PROCEDURE IF EXISTS GetJobsById $$

CREATE PROCEDURE GetJobsById (
    IN p_hr_id INT
)
BEGIN
    SELECT 
        id AS job_id,
        hr_id,
        job_title,
        Company_name,
        department,
        job_type,
        location,
        description,
        salary,
        vacancies,
        created_at,
        updated_at
    FROM job_postings
    WHERE hr_id = p_hr_id;
END $$

DELIMITER ;
