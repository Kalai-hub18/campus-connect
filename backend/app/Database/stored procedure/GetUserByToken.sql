DELIMITER $$
DROP PROCEDURE IF EXISTS GetUserByToken $$
CREATE PROCEDURE GetUserByToken (
    IN p_token VARCHAR(100)
)
BEGIN
    SELECT * FROM users WHERE reset_token = p_token AND reset_token_expiry >= NOW();
END $$

DELIMITER ; 