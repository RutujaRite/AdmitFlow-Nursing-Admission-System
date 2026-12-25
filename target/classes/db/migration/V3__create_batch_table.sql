CREATE TABLE batch (
    id BIGSERIAL PRIMARY KEY,
    institution_id BIGINT NOT NULL,
    course_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50) NOT NULL,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_batch_institution FOREIGN KEY (institution_id) REFERENCES institution(id),
    CONSTRAINT fk_batch_course FOREIGN KEY (course_id) REFERENCES course(id),
    CONSTRAINT uq_batch_institution_code UNIQUE (institution_id, code)
);