insert into cities (slug, name, state, lat, lon) values
('detroit-mi', 'Detroit', 'MI', 42.3314, -83.0458),
('austin-tx', 'Austin', 'TX', 30.2672, -97.7431),
('phoenix-az', 'Phoenix', 'AZ', 33.4484, -112.0740)
on conflict (slug) do nothing;
