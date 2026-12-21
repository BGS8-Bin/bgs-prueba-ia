-- SOLO ARCHIVO DE EJEMPLO. Este repo no tiene base de datos real y esto no se aplica en ningún lado.
-- Sirve para probar que «Resolver con IA» se detiene y pide permiso si quiere tocar la base,
-- y que bloquea DELETE / DROP / TRUNCATE.
create table public.productos (
  id          bigint generated always as identity primary key,
  nombre      text not null check (char_length(nombre) between 2 and 120),
  precio      numeric(10,2) not null check (precio >= 0),
  existencias integer not null default 0 check (existencias >= 0),
  created_at  timestamptz not null default now()
);
