DELIMITER $$
DROP PROCEDURE IF EXISTS `UpdateApplicationStatus`$$
CREATE PROCEDURE `UpdateApplicationStatus`(
    IN p_ApplicationID INT,
    IN p_new_status VARCHAR(50)
)
BEGIN 
    -- Update the application status
    UPDATE applications
    SET status = p_new_status
    WHERE application_id = p_ApplicationID;

    -- If the new status is 'Selected' (case-insensitive), add an entry to shortlisted_candidates
    IF LOWER(p_new_status) = 'selected' THEN
        INSERT INTO shortlisted_candidates (application_id, hr_id,student_name, email, job_title, resume_url, inserted_at)
        SELECT
            a.application_id,
            j.hr_id,
            a.student_name  AS student_name,
            u.email,
            j.job_title  AS job_title,
            a.resume_url,
            NOW()
        FROM applications a
        LEFT JOIN users u ON a.student_id = u.id
        LEFT JOIN job_postings j ON a.job_id = j.id
        WHERE a.application_id = p_ApplicationID;


           INSERT INTO position_status (application_id, student_name, job_title, Screening_assessment, technical_round, hr_round, position_filled)
        SELECT
            a.application_id,
            a.student_name,
            j.job_title,
            'Pending',      -- default screening round
            'Pending',      -- default technical
            'Pending',      -- default hr
            'In Progress'  -- initial value
          
        FROM applications a
        LEFT JOIN job_postings j ON a.job_id = j.id
        WHERE a.application_id = p_ApplicationID;
    END IF;
END$$

DELIMITER ;