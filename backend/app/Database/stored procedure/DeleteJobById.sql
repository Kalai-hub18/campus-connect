DELIMITER $$
DROP PROCEDURE IF EXISTS DeleteJobById $$
CREATE PROCEDURE DeleteJobById(
    IN p_jobId INT
)
BEGIN 
 IF EXISTS (SELECT 1 FROM job_postings WHERE d = p_jobId) THEN
        DELETE FROM job_postings WHERE id = p_jobId;
 END IF;

END $$

DELIMITER ;