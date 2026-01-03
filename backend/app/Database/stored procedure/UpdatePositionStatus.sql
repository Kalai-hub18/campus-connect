DELIMITER //

DROP PROCEDURE IF EXISTS UpdatePositionStatus //

CREATE PROCEDURE UpdatePositionStatus(
    IN p_application_id INT,
    IN p_round_name VARCHAR(50),
    IN p_status VARCHAR(100)
)
BEGIN
    DECLARE v_position_filled VARCHAR(100);
    
CASE LOWER(p_round_name)
    WHEN 'first screening assessment' THEN
        UPDATE position_status 
        SET Screening_assessment = p_status,
            updated_at = NOW()
        WHERE application_id = p_application_id;

    WHEN 'technical' THEN
        UPDATE position_status 
        SET technical_round = p_status,
            updated_at = NOW()
        WHERE application_id = p_application_id;

    WHEN 'hr round' THEN
        UPDATE position_status 
        SET hr_round = p_status,
            updated_at = NOW()
        WHERE application_id = p_application_id;
END CASE;


   SELECT 
    CASE 
        WHEN (UPPER(Screening_assessment) = 'COMPLETED'
          AND UPPER(technical_round) = 'COMPLETED'
          AND UPPER(hr_round) = 'COMPLETED')
        THEN 'Filled'
        ELSE 'In Progress'
    END INTO v_position_filled
FROM position_status
WHERE application_id = p_application_id;

    UPDATE position_status
    SET position_filled = v_position_filled,
        updated_at = NOW()
    WHERE application_id = p_application_id;

    -- Return the updated row
    SELECT 
        application_id,
        student_name,
        Screening_assessment,
        technical_round,
        hr_round,
        position_filled,
        updated_at
    FROM position_status
    WHERE application_id = p_application_id;

END //

DELIMITER ;
