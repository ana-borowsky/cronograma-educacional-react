SET NAMES utf8mb4;
SET @@session.character_set_connection = 'utf8mb4';
CREATE DATABASE IF NOT EXISTS beezer CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE beezer;

CREATE TABLE IF NOT EXISTS user (
    idUser INTEGER NOT NULL AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(256),
    PRIMARY KEY (idUser)
);

CREATE TABLE IF NOT EXISTS freeTime (
    idTime INTEGER NOT NULL AUTO_INCREMENT,
    idUser INTEGER NOT NULL,
    weekDay VARCHAR(45) NOT NULL,
    startTime TIME NOT NULL,
    durationTime INTEGER NOT NULL,
    PRIMARY KEY(idTime),
    FOREIGN KEY(idUser) REFERENCES user(idUser) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS discipline (
    idDiscipline INTEGER NOT NULL AUTO_INCREMENT,
    idUser INTEGER NOT NULL,
    name VARCHAR(150) NOT NULL,
    color VARCHAR(12) NOT NULL,
    project VARCHAR(45) NOT NULL,
    classroom VARCHAR(45),
    weight SMALLINT NOT NULL,
    PRIMARY KEY(idDiscipline),
    FOREIGN KEY(idUser) REFERENCES user(idUser) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS discipline_schedule (
    idDisciplineSchedule INTEGER NOT NULL AUTO_INCREMENT,
    idDiscipline INTEGER NOT NULL,
    day VARCHAR(45) NOT NULL,
    startTime TIME NOT NULL,
    endTime TIME NOT NULL,
    PRIMARY KEY(idDisciplineSchedule),
    FOREIGN KEY(idDiscipline) REFERENCES discipline(idDiscipline) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS task (
    idTask INTEGER NOT NULL AUTO_INCREMENT,
    idDiscipline INTEGER NOT NULL,
    name VARCHAR(150) NOT NULL,
    type ENUM('Prova', 'Trabalho') NOT NULL,
    estimatedHours TIME NOT NULL,
    dueDate DATE NOT NULL,
    status ENUM('Pendente', 'Concluído') NOT NULL,
    weight SMALLINT NOT NULL,
    PRIMARY KEY(idTask),
    FOREIGN KEY(idDiscipline) REFERENCES discipline(idDiscipline) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS planning (
    idPlanning INTEGER NOT NULL AUTO_INCREMENT,
    idTask INTEGER NOT NULL,
    executionDate DATE NOT NULL,
    startTime TIME NOT NULL,
    endTime TIME NOT NULL,
    finalWeight INTEGER NOT NULL,
    PRIMARY KEY(idPlanning),
    FOREIGN KEY(idTask) REFERENCES task(idTask) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS schedule (
    idSchedule INTEGER NOT NULL AUTO_INCREMENT,
    idUser INTEGER NOT NULL,
    idPlanning INTEGER NOT NULL,
    PRIMARY KEY(idSchedule),
    FOREIGN KEY(idUser) REFERENCES user(idUser) ON DELETE CASCADE,
    FOREIGN KEY(idPlanning) REFERENCES planning(idPlanning) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS file (
    idFile INTEGER NOT NULL AUTO_INCREMENT,
    idUser INTEGER NOT NULL,
    name VARCHAR(255) NOT NULL,
    type VARCHAR(50) NOT NULL,
    data BLOB NOT NULL,
    PRIMARY KEY(idFile),
    FOREIGN KEY(idUser) REFERENCES user(idUser) ON DELETE CASCADE
);

SET FOREIGN_KEY_CHECKS = 0;
-- Inserindo usuários
INSERT INTO user (name, email, password) VALUES
('Maria Silva', 'maria.silva@email.com', '$2a$10$abcdefghijklmnopqrstuvwxyz123456');

-- Inserindo horários livres
insert into beezer.freeTime (idTime, idUser, weekDay, startTime, durationTime)
values  (1, 1, 'Segunda-feira', '14:00:00', 60),
        (2, 1, 'Segunda-feira', '20:00:00', 60),
        (3, 1, 'Segunda-feira', '21:00:00', 60),
		(4, 1, 'Segunda-feira', '22:00:00', 60),
        (5, 1, 'Terça-feira', '13:00:00', 60),
        (6, 1, 'Terça-feira', '14:00:00', 60),
		(7, 1, 'Terça-feira', '16:00:00', 60),
        (8, 1, 'Terça-feira', '17:00:00', 60),
        (9, 1, 'Quarta-feira', '07:00:00', 60),
        (10, 1, 'Quarta-feira', '15:00:00', 60),
        (11, 1, 'Quarta-feira', '16:00:00', 60),
        (12, 1, 'Quinta-feira', '10:00:00', 60),
        (13, 1, 'Quinta-feira', '11:00:00', 60),
        (14, 1, 'Quinta-feira', '14:00:00', 60),
        (15, 1, 'Quinta-feira', '15:00:00', 60),
        (16, 1, 'Quinta-feira', '18:00:00', 60),
        (17, 1, 'Quinta-feira', '19:00:00', 60),
		(18, 1, 'Sexta-feira', '20:00:00', 60),
		(19, 1, 'Sábado', '18:00:00', 60),
		(20, 1, 'Sábado', '19:00:00', 60),
        (21, 1, 'Sábado', '20:00:00', 60),
        (22, 1, 'Domingo', '15:00:00', 60),
		(23, 1, 'Domingo', '20:00:00', 60);


-- Inserindo disciplinas
insert into beezer.discipline (idDiscipline, idUser, name, color, project, classroom, weight)
values  (1, 1, 'Algoritmos e Programação', 'green', 'Projeto Final', 'Lab 101', 10),
        (2, 1, 'Banco de Dados', 'blue', 'Sistema Web', 'Sala 203', 9),
        (3, 1, 'Engenharia de Software', 'blue', 'App Mobile', 'Sala 305', 8);

-- Inserindo horários das disciplinas
insert into beezer.discipline_schedule (idDisciplineSchedule, idDiscipline, day, startTime, endTime)
values  (1, 1, 'Segunda-feira', '08:00:00', '10:00:00'),
        (2, 1, 'Quarta-feira', '08:00:00', '10:00:00'),
        (3, 2, 'Terça-feira', '08:00:00', '10:00:00'),
        (4, 2, 'Quinta-feira', '08:00:00', '10:00:00'),
        (5, 3, 'Quarta-feira', '10:00:00', '12:00:00');

-- @ws = segunda-feira da semana atual (relativo ao dia em que o script roda)
SET @ws = DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY);

-- Inserindo tarefas
insert into beezer.task (idTask, idDiscipline, name, type, estimatedHours, dueDate, status, weight)
values  (1,  1, 'Prova Parcial 1',                          'Prova',    '02:00:00', @ws,                               'Pendente', 10),
        (2,  1, 'Trabalho de Ordenação',                    'Trabalho', '08:00:00', @ws,                               'Pendente',  8),
        (3,  1, 'Lista de Exercícios 3',                    'Trabalho', '04:00:00', @ws,                               'Pendente',  5),
        (4,  1, 'Prova Final - Estruturas de Dados',        'Prova',    '03:00:00', DATE_ADD(@ws, INTERVAL 26 DAY),    'Pendente', 10),
        (5,  1, 'Trabalho Prático - Recursividade',         'Trabalho', '08:00:00', @ws,                               'Pendente',  7),
        (6,  1, 'Prova Parcial 2 - Vetores e Matrizes',     'Prova',    '02:00:00', DATE_ADD(@ws, INTERVAL  7 DAY),    'Pendente', 10),
        (7,  2, 'Modelagem de Dados',                       'Trabalho', '10:00:00', DATE_ADD(@ws, INTERVAL  9 DAY),    'Pendente',  9),
        (8,  2, 'Prova de SQL',                             'Prova',    '02:00:00', DATE_ADD(@ws, INTERVAL  8 DAY),    'Pendente', 10),
        (9,  2, 'Prova Prática - Joins e Views',            'Prova',    '03:00:00', DATE_ADD(@ws, INTERVAL 32 DAY),    'Pendente', 10),
        (10, 2, 'Projeto Físico - Índices e Procedures',    'Trabalho', '12:00:00', DATE_ADD(@ws, INTERVAL 36 DAY),    'Pendente',  9),
        (11, 2, 'Trabalho Conceitual - Transações (ACID)',  'Trabalho', '06:00:00', DATE_ADD(@ws, INTERVAL  1 DAY),    'Pendente',  6),
        (12, 2, 'Prova Parcial 1 - MER/DER',               'Prova',    '02:00:00', DATE_ADD(@ws, INTERVAL  2 DAY),    'Pendente', 10),
        (13, 3, 'Documentação do Projeto',                  'Trabalho', '12:00:00', DATE_ADD(@ws, INTERVAL 11 DAY),    'Pendente',  7),
        (14, 3, 'Apresentação Seminário',                   'Trabalho', '06:00:00', DATE_ADD(@ws, INTERVAL  9 DAY),    'Pendente',  8),
        (15, 3, 'Trabalho - Requisitos Funcionais (RF)',    'Trabalho', '10:00:00', DATE_ADD(@ws, INTERVAL 10 DAY),    'Pendente',  8),
        (16, 3, 'Prova Conceitual - Métodos Ágeis (Scrum)','Prova',    '02:00:00', DATE_ADD(@ws, INTERVAL  2 DAY),    'Pendente', 10),
        (17, 3, 'Prova de Modelagem de Diagrama de Classes','Prova',   '02:00:00', DATE_ADD(@ws, INTERVAL  1 DAY),    'Pendente', 10),
        (18, 3, 'Prova de Modelagem de Casos de Uso',      'Prova',    '02:00:00', @ws,                               'Pendente', 10);

-- Inserindo planejamentos (sessões de estudo distribuídas pela semana atual)
insert into beezer.planning (idPlanning, idTask, executionDate, startTime, endTime, finalWeight)
values  (1,  4,  @ws,                              '14:00:00', '15:00:00', 90),
        (2,  11, @ws,                              '20:00:00', '22:00:00', 92),
        (3,  17, @ws,                              '22:00:00', '23:00:00', 92),
        (4,  12, DATE_ADD(@ws, INTERVAL 1 DAY),   '13:00:00', '15:00:00', 90),
        (5,  16, DATE_ADD(@ws, INTERVAL 1 DAY),   '16:00:00', '18:00:00', 92),
        (6,  1,  DATE_ADD(@ws, INTERVAL 2 DAY),   '07:00:00', '08:00:00', 90),
        (7,  9,  DATE_ADD(@ws, INTERVAL 2 DAY),   '15:00:00', '17:00:00', 90),
        (8,  8,  DATE_ADD(@ws, INTERVAL 3 DAY),   '10:00:00', '12:00:00', 92),
        (9,  7,  DATE_ADD(@ws, INTERVAL 3 DAY),   '14:00:00', '16:00:00', 90),
        (10, 14, DATE_ADD(@ws, INTERVAL 3 DAY),   '18:00:00', '20:00:00', 92),
        (11, 15, DATE_ADD(@ws, INTERVAL 4 DAY),   '20:00:00', '21:00:00', 92),
        (12, 13, DATE_ADD(@ws, INTERVAL 5 DAY),   '18:00:00', '21:00:00', 90),
        (13, 10, DATE_ADD(@ws, INTERVAL 6 DAY),   '15:00:00', '16:00:00', 92),
        (14, 8,  DATE_ADD(@ws, INTERVAL 6 DAY),   '20:00:00', '21:00:00', 92);

-- Inserindo agendamentos
insert into beezer.schedule (idSchedule, idUser, idPlanning)
values  (1, 1, 1),
        (2, 1, 2),
        (3, 1, 3),
        (4, 1, 4),
        (5, 1, 5),
        (6, 1, 6),
        (7, 1, 7),
        (8, 1, 8),
        (9, 1, 9),
        (10, 1, 10),
        (11, 1, 11),
        (12, 1, 12),
        (13, 1, 13),
        (14, 1, 14);
        
        
-- Inserindo arquivos (exemplo com dados fictícios em BLOB)
INSERT INTO file (idUser, name, type, data) VALUES
(1, 'resumo_algoritmos.pdf', 'application/pdf', 0x255044462D312E34),
(1, 'diagrama_er.png', 'image/png', 0x89504E470D0A1A0A),
(2, 'formulas_calculo.docx', 'application/docx', 0x504B0304140006),
(3, 'codigo_avl.cpp', 'text/plain', 0x23696E636C756465);

-- Reabilita checagem de chaves estrangeiras
SET FOREIGN_KEY_CHECKS = 1;