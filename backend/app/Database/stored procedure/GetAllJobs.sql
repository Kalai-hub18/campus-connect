DELIMITER $$

DROP PROCEDURE IF EXISTS GetAllJobs $$

CREATE PROCEDURE GetAllJobs()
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
    FROM job_postings;
END $$

DELIMITER ;
