CREATE SCHEMA IF NOT EXISTS ouch;

CREATE TABLE ouch.a
(
    id      int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    payload text
);

CREATE TABLE ouch.b
(
    id   int GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    a_id int REFERENCES ouch.a (id)
);