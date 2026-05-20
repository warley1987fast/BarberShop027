insert into public.site_settings (business_name, slogan, description, whatsapp, instagram_url, address, google_maps_url, hero_title, hero_subtitle, primary_cta_text, opening_hours_text)
values ('Barbearia Premium', 'Corte, barba e estilo no mais alto padrão', 'Uma barbearia moderna com atendimento profissional, agenda online e experiência premium.', '5500000000000', 'https://instagram.com/', 'Rua Principal, 123 - Centro', 'https://maps.google.com', 'Seu visual no próximo nível', 'Agende online em poucos cliques e seja atendido por profissionais especialistas.', 'Agendar agora', 'Segunda a sexta: 09:00 às 19:00 | Sábado: 09:00 às 17:00')
on conflict do nothing;

insert into public.services (name, description, price, duration_minutes, active, featured, display_order) values
('Corte masculino', 'Corte moderno, alinhado ao seu estilo.', 40, 40, true, true, 1),
('Barba', 'Modelagem, acabamento e toalha quente.', 30, 30, true, true, 2),
('Corte + Barba', 'Combo clássico com acabamento completo.', 65, 70, true, true, 3),
('Sobrancelha', 'Design e limpeza para valorizar o olhar.', 15, 15, true, false, 4),
('Pigmentação', 'Correção e destaque com resultado natural.', 35, 30, true, false, 5),
('Combo completo', 'Corte, barba, sobrancelha e finalização.', 90, 90, true, true, 6)
on conflict do nothing;

insert into public.barbers (name, bio, specialties, active) values
('João Barber', 'Especialista em degradê, barba e finalização.', array['Degradê','Barba','Combo'], true),
('Lucas Style', 'Profissional focado em cortes modernos e atendimento rápido.', array['Corte masculino','Sobrancelha'], true)
on conflict do nothing;

insert into public.business_hours (day_of_week, open_time, close_time, is_closed) values
(0, null, null, true),
(1, '09:00', '19:00', false),
(2, '09:00', '19:00', false),
(3, '09:00', '19:00', false),
(4, '09:00', '19:00', false),
(5, '09:00', '19:00', false),
(6, '09:00', '17:00', false)
on conflict (day_of_week) do update set open_time=excluded.open_time, close_time=excluded.close_time, is_closed=excluded.is_closed;
