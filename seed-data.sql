-- Seed data for migrating existing projects to Supabase
-- Run this after creating the tables with supabase-migration.sql

-- Insert projects
INSERT INTO projects (id, title, slug, description) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Tori', 'tori', 'An intricately designed shrine environment featuring spiritual ambiance and architectural finesse.'),
('550e8400-e29b-41d4-a716-446655440002', 'The Canyon', 'canyon', 'A majestic canyon scene showcasing dramatic rock formations and cinematic lighting.'),
('550e8400-e29b-41d4-a716-446655440003', 'Devis', 'devis', 'A collection of deity character models featuring intricate detailing and cultural significance.'),
('550e8400-e29b-41d4-a716-446655440004', 'Garden', 'garden', 'A serene garden environment filled with lush greenery and tranquil atmosphere.'),
('550e8400-e29b-41d4-a716-446655440005', 'Hall', 'hall', 'A grand hall environment designed with attention to lighting, structure, and spatial depth.'),
('550e8400-e29b-41d4-a716-446655440006', 'Kali', 'kali', 'A dynamic series of renders depicting Goddess Kali in various expressive forms.'),
('550e8400-e29b-41d4-a716-446655440007', 'Lalita', 'lalita', 'A serene depiction of Goddess Lalita, accompanied by vibrant environments and symbolic aesthetics.'),
('550e8400-e29b-41d4-a716-446655440008', 'Lavender Environment', 'lavender-environment', 'A calming lavender field environment designed with vibrant color palettes and soft lighting.'),
('550e8400-e29b-41d4-a716-446655440009', 'Shrine', 'shrine', 'An intricately designed shrine environment featuring spiritual ambiance and architectural finesse.');

-- Insert project media for Tori
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'video', '/Project_Media/Videos/LS_Slow-Track-Shot.mp4', 0),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R1_1.jpeg', 1),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R2_1.jpeg', 2),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R3_1.jpeg', 3),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R1.jpeg', 4),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R2.jpeg', 5),
('550e8400-e29b-41d4-a716-446655440001', 'image', '/Project_Media/Tori/R3.jpeg', 6);

-- Insert project media for Canyon
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'video', '/Project_Media/Canyon/canyon_vid.mp4', 0),
('550e8400-e29b-41d4-a716-446655440002', 'image', '/Project_Media/Canyon/canyon_img.png', 1);

-- Insert project media for Devis
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'image', '/Project_Media/Devis/Lakshmi.jpg', 0),
('550e8400-e29b-41d4-a716-446655440003', 'image', '/Project_Media/Devis/Lalita.jpg', 1),
('550e8400-e29b-41d4-a716-446655440003', 'image', '/Project_Media/Devis/saraswati.jpg', 2),
('550e8400-e29b-41d4-a716-446655440003', 'image', '/Project_Media/Devis/trio.png', 3);

-- Insert project media for Garden
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'video', '/Project_Media/Garden/garden_vid.mp4', 0),
('550e8400-e29b-41d4-a716-446655440004', 'image', '/Project_Media/Garden/garden_img.png', 1);

-- Insert project media for Hall
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440005', 'video', '/Project_Media/hall/hall_vid.mp4', 0),
('550e8400-e29b-41d4-a716-446655440005', 'image', '/Project_Media/hall/hall_img.png', 1);

-- Insert project media for Kali
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_01.jpg', 0),
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_02.jpg', 1),
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_03.jpg', 2),
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_04.jpg', 3),
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_05.jpg', 4),
('550e8400-e29b-41d4-a716-446655440006', 'image', '/Project_Media/Kali/Kali_06.jpg', 5);

-- Insert project media for Lalita
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440007', 'video', '/Project_Media/Lalita/lalita_vid.mp4', 0),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_1.png', 1),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_2.png', 2),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_3.png', 3),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_4.png', 4),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_5.png', 5),
('550e8400-e29b-41d4-a716-446655440007', 'image', '/Project_Media/Lalita/lalita_6.jpeg', 6);

-- Insert project media for Lavender Environment
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440008', 'image', '/Project_Media/LavenderEnv/Lav1.jpg', 0),
('550e8400-e29b-41d4-a716-446655440008', 'image', '/Project_Media/LavenderEnv/Lav2.jpg', 1),
('550e8400-e29b-41d4-a716-446655440008', 'image', '/Project_Media/LavenderEnv/Lav3.jpg', 2);

-- Insert project media for Shrine
INSERT INTO project_media (project_id, type, url, order_index) VALUES
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_1.jpg', 0),
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_2.jpg', 1),
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_3.jpg', 2),
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_4.jpg', 3),
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_5.jpg', 4),
('550e8400-e29b-41d4-a716-446655440009', 'image', '/Project_Media/Shrine/Shrine_6.jpg', 5);

-- Insert categories for Tori
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440001', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440001', 'Architecture'),
('550e8400-e29b-41d4-a716-446655440001', 'Nature');

-- Insert categories for Canyon
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440002', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440002', 'Video Environment');

-- Insert categories for Devis
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440003', '3D Characters'),
('550e8400-e29b-41d4-a716-446655440003', 'Divine Models');

-- Insert categories for Garden
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440004', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440004', 'Nature');

-- Insert categories for Hall
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440005', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440005', 'Architecture');

-- Insert categories for Kali
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440006', '3D Characters'),
('550e8400-e29b-41d4-a716-446655440006', 'Divine Models');

-- Insert categories for Lalita
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440007', '3D Characters'),
('550e8400-e29b-41d4-a716-446655440007', 'Divine Models');

-- Insert categories for Lavender Environment
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440008', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440008', 'Nature');

-- Insert categories for Shrine
INSERT INTO project_categories (project_id, category) VALUES
('550e8400-e29b-41d4-a716-446655440009', '3D Environment'),
('550e8400-e29b-41d4-a716-446655440009', 'Architecture');

-- Insert software for Tori
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Unreal Engine'),
('550e8400-e29b-41d4-a716-446655440001', 'Blender'),
('550e8400-e29b-41d4-a716-446655440001', 'Substance Painter');

-- Insert software for Canyon
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440002', 'Unreal Engine'),
('550e8400-e29b-41d4-a716-446655440002', 'Blender');

-- Insert software for Devis
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440003', 'Blender'),
('550e8400-e29b-41d4-a716-446655440003', 'Substance Painter'),
('550e8400-e29b-41d4-a716-446655440003', 'Marvelous Designer');

-- Insert software for Garden
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440004', 'Unreal Engine'),
('550e8400-e29b-41d4-a716-446655440004', 'Blender');

-- Insert software for Hall
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440005', 'Unreal Engine'),
('550e8400-e29b-41d4-a716-446655440005', 'Blender');

-- Insert software for Kali
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440006', 'Blender'),
('550e8400-e29b-41d4-a716-446655440006', 'Substance Painter'),
('550e8400-e29b-41d4-a716-446655440006', 'Marvelous Designer');

-- Insert software for Lalita
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440007', 'Blender'),
('550e8400-e29b-41d4-a716-446655440007', 'Substance Painter'),
('550e8400-e29b-41d4-a716-446655440007', 'Marvelous Designer');

-- Insert software for Lavender Environment
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440008', 'Blender');

-- Insert software for Shrine
INSERT INTO project_software (project_id, software) VALUES
('550e8400-e29b-41d4-a716-446655440009', 'Unreal Engine');