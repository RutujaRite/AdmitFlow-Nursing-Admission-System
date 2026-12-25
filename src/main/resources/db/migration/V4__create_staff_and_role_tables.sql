-- 1. Role Table
CREATE TABLE role (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(200)
);
-- 2. Default Roles
INSERT INTO role (name, description)
VALUES ('COLLEGE_ADMIN', 'Manages college operations'),
    ('STAFF', 'Handles admission operations');
-- 3. Staff Table
CREATE TABLE staff (
    id BIGSERIAL PRIMARY KEY,
    institution_id BIGINT NOT NULL,
    role_id BIGINT NOT NULL,
    name VARCHAR(150) NOT NULL,
    email VARCHAR(150) NOT NULL,
    password VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_staff_institution FOREIGN KEY (institution_id) REFERENCES institution(id),
    CONSTRAINT fk_staff_role FOREIGN KEY (role_id) REFERENCES role(id),
    CONSTRAINT uq_staff_institution_email UNIQUE (institution_id, email)
);