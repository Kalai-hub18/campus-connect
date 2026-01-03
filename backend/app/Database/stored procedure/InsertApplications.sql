DELIMITER $$

DROP PROCEDURE IF EXISTS InsertApplications $$

CREATE PROCEDURE InsertApplications (
    IN p_job_id INT,
    IN p_student_id INT,
    IN p_resume_url VARCHAR(255),
    IN p_cover_letter TEXT
)
BEGIN
    DECLARE user_type_check ENUM('student','hr');
    DECLARE full_name VARCHAR(100);

    -- Check if the student_id exists and is a student
    SELECT user_type, CONCAT(first_name, ' ', last_name) 
    INTO user_type_check, full_name
    FROM users
    WHERE id = p_student_id;

    IF user_type_check IS NULL THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'User does not exist';
    ELSEIF user_type_check != 'student' THEN
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Only students can apply';
    ELSE
        -- Insert into applications table including student_name
        INSERT INTO applications (
            job_id,
            student_id,
            student_name,
            resume_url,
            cover_letter
        ) VALUES (
            p_job_id,
            p_student_id,
            full_name,
            p_resume_url,
            p_cover_letter
        );
    END IF;
END $$

DELIMITER ;
