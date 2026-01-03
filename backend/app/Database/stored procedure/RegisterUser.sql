DROP PROCEDURE IF EXISTS InsertUser;
DELIMITER //

CREATE PROCEDURE InsertUser(
    IN p_first_name VARCHAR(100),
    IN p_last_name VARCHAR(100),
    IN p_email VARCHAR(50),
    IN p_password VARCHAR(50),
    IN p_user_type ENUM('student','hr'),
    IN p_company_name VARCHAR(100)
)
BEGIN
    DECLARE existing_count INT;
    DECLARE new_user_id INT;

    -- Check if email exists
    SELECT COUNT(*) INTO existing_count
    FROM users
    WHERE Email = p_email;

    IF existing_count = 0 THEN
        -- Insert into users table with company_name for HR
        IF p_user_type = 'hr' THEN
            INSERT INTO users (first_name, last_name, Email, Password, user_type, company_name)
            VALUES (p_first_name, p_last_name, p_email, p_password, p_user_type, p_company_name);
        ELSE
            INSERT INTO users (first_name, last_name, Email, Password, user_type)
            VALUES (p_first_name, p_last_name, p_email, p_password, p_user_type);
        END IF;

        -- Get the inserted user's ID
        SET new_user_id = LAST_INSERT_ID();

        -- If HR, insert into companies table
        IF p_user_type = 'hr' THEN
            INSERT INTO companies (company_name, hr_id)
            VALUES (p_company_name, new_user_id);
        END IF;

    ELSE
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Email already exists.';
    END IF;
END;
//
DELIMITER ;
