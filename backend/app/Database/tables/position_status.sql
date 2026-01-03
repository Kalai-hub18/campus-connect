CREATE TABLE position_status (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id INT,
 student_name VARCHAR(255),
Screening_assessment VARCHAR(100),
   technical_round VARCHAR(100),
   hr_round VARCHAR(100),
   position_filled VARCHAR(100),
  inserted_at DATETIME,
  updated_at DATETIME
);
ALTER TABLE position_status
ADD INDEX (application_id);
ALTER TABLE 
position_status
add column job|_title
VARCHAR(255) NOT NULL;