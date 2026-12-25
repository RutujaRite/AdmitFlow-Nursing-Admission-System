CREATE TABLE course (
    id BIGSERIAL PRIMARY KEY,
    institution_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_course_institution FOREIGN KEY (institution_id) REFERENCES institution(id),
    CONSTRAINT uq_course_institution_code UNIQUE (institution_id, code)
);