DELIMITER $$

DROP PROCEDURE IF EXISTS GetApplicationsByJob $$

CREATE PROCEDURE GetApplicationsByJob(IN p_job_id INT)
BEGIN
    SELECT 
        a.application_id, 
        u.first_name, 
        u.last_name, 
        a.status, 
        a.resume_url, 
        a.cover_letter, 
        a.applied_at
    FROM applications a
    JOIN users u ON a.student_id = u.id
    WHERE a.job_id = p_job_id
    ORDER BY a.applied_at DESC;
END $$

DELIMITER ;
