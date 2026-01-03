CREATE TABLE shortlisted_candidates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  application_id INT,
  student_name VARCHAR(255),
  email VARCHAR(255),
  job_title VARCHAR(255),
  resume_url VARCHAR(255),
  inserted_at DATETIME


  ALTER TABLE shortlisted_candidates ADD COLUMN hr_id INT AFTER application_id;
);