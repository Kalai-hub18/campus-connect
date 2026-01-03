DELIMITER $$
DROP PROCEDURE IF EXISTS LoginUser $$
CREATE PROCEDURE LoginUser (
IN user_email VARCHAR(50),
IN user_password VARCHAR(50)
)
BEGIN 
SELECT*FROM users
WHERE Email=user_email AND Password =user_password;
END $$

DELIMITER ;