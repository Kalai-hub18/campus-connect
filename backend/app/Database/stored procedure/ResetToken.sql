DELIMITER $$
DROP PROCEDURE IF EXISTS ResetToken $$
CREATE PROCEDURE ResetToken (
    IN p_email VARCHAR(50),
    IN p_token VARCHAR(100),
    IN p_expiry DATETIME
)
BEGIN
    UPDATE users
    SET reset_token = p_token,
        reset_token_expiry = DATE_ADD(NOW(), INTERVAL 1 HOUR)
    WHERE Email = p_email;
END $$

DELIMITER ;
