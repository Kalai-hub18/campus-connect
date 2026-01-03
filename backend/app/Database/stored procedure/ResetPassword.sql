DELIMITER $$
DROP PROCEDURE IF EXISTS ResetPassword $$
CREATE PROCEDURE ResetPassword (
    IN p_token VARCHAR(100),
    IN p_new_password VARCHAR(100)
)
BEGIN
    UPDATE users
    SET Password = p_new_password,
        reset_token = NULL,
        reset_token_expiry = NULL
    WHERE reset_token = p_token AND reset_token_expiry >= NOW();
END $$

DELIMITER ;
