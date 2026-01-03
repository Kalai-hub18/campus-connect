DELIMITER $$

DROP PROCEDURE IF EXISTS GetCountofJobs $$

CREATE PROCEDURE GetCountofJobs(
    p_hr_id INT
)
BEGIN 

 

    -- Get the count of jobs for the HR
    SELECT COUNT(*) AS job_count
    FROM job_postings
    WHERE hr_id = p_hr_id;

END $$

DELIMITER ;