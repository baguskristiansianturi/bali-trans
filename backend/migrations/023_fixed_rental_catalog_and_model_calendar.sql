-- 023: activate the fixed public rental catalogue and give each model an
-- owner-managed availability calendar. This creates model master data and
-- sellable catalogue entries only; it does not invent physical fleet units.

CREATE TABLE IF NOT EXISTS fleet_model_availability_blocks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  vehicle_model_id UUID NOT NULL REFERENCES fleet_vehicle_models(id) ON DELETE RESTRICT,
  starts_on DATE NOT NULL,
  ends_on DATE NOT NULL,
  period DATERANGE GENERATED ALWAYS AS (daterange(starts_on, ends_on, '[]')) STORED,
  reason TEXT NOT NULL DEFAULT 'operational_block'
    CHECK (reason IN ('maintenance','personal_use','operational_block','other')),
  notes TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active','cancelled')),
  created_by UUID REFERENCES admin_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  cancelled_at TIMESTAMPTZ,
  CHECK (ends_on >= starts_on),
  EXCLUDE USING gist (vehicle_model_id WITH =, period WITH &&) WHERE (status='active')
);
CREATE INDEX IF NOT EXISTS fleet_model_availability_period_idx
  ON fleet_model_availability_blocks USING gist(period);
CREATE INDEX IF NOT EXISTS fleet_model_availability_model_dates_idx
  ON fleet_model_availability_blocks(vehicle_model_id, starts_on, ends_on)
  WHERE status='active';

WITH vehicle_seed(make,model,category_slug,code,name,capacity,luggage,year_label,summary,description,normal_price,sale_price,image_url) AS (
  VALUES
  ('Toyota','Calya','reguler','calya','Toyota Calya',6,'3 medium','Tahun kendaraan: 2022+','Mobil ringkas untuk perjalanan praktis bersama keluarga kecil.','Pilihan kendaraan ringkas untuk perjalanan harian dan kebutuhan wisata keluarga kecil di Bali.',650000,625000,'./assets/images/toyota-calya.webp'),
  ('Toyota','Avanza','reguler','avanza','Toyota Avanza',6,'3 medium','Tahun kendaraan: 2022+','Pilihan serbaguna untuk perjalanan keluarga dan aktivitas di Bali.','MPV serbaguna untuk perjalanan keluarga, penjemputan, dan aktivitas wisata di Bali.',700000,650000,''),
  ('Suzuki','Ertiga','reguler','ertiga','Suzuki Ertiga',6,'3 medium','Tahun kendaraan: 2022+','MPV keluarga untuk perjalanan harian dan kebutuhan wisata.','Pilihan MPV untuk perjalanan keluarga dan aktivitas wisata dengan rute yang fleksibel.',700000,700000,''),
  ('Toyota','Rush','reguler','rush','Toyota Rush',6,'3 medium','Tahun kendaraan: 2022+','SUV keluarga untuk menjelajahi berbagai area di Bali.','SUV untuk perjalanan keluarga dan wisata di Bali. Kapasitas dan kebutuhan bagasi mengikuti informasi kendaraan.',750000,750000,''),
  ('Mitsubishi','Xpander','premium','xpander','Mitsubishi Xpander',7,'3 medium','Tahun kendaraan: 2022+','MPV modern untuk perjalanan keluarga dan rombongan kecil.','MPV untuk perjalanan keluarga dan rombongan kecil yang mengutamakan ruang kabin.',800000,800000,''),
  ('Toyota','Innova Reborn','premium','reborn','Innova Reborn',7,'3 medium','Tahun kendaraan: 2021+','MPV untuk perjalanan keluarga dengan ruang lebih lega.','Pilihan MPV untuk perjalanan wisata keluarga, penjemputan, dan perjalanan privat di Bali.',950000,825000,''),
  ('Toyota','Innova Zenix','premium','zenix','Innova Zenix',7,'3 medium','Tahun kendaraan: 2023+','MPV modern untuk perjalanan wisata keluarga.','MPV untuk perjalanan privat dan wisata keluarga di Bali.',1200000,1200000,''),
  ('Toyota','Fortuner','premium','fortuner','Toyota Fortuner',7,'3 medium','Tahun kendaraan: 2023+','SUV premium untuk perjalanan pribadi dan keluarga.','SUV untuk perjalanan privat dan wisata dengan kapasitas hingga tujuh penumpang.',1400000,1400000,''),
  ('Denza','Denza','luxury','denza','Denza',6,'3 medium','Tahun kendaraan: 2023+','Pilihan kendaraan luxury untuk perjalanan privat.','Kendaraan kategori luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.',2500000,2500000,''),
  ('Toyota','Alphard','luxury','alphard','Toyota Alphard',6,'3 medium','Tahun kendaraan: 2023+','MPV luxury untuk perjalanan keluarga dan tamu khusus.','MPV luxury untuk perjalanan privat, keluarga, dan penjemputan tamu.',2800000,2800000,''),
  ('Lexus','LM 500','luxury','lexus-lm','Lexus LM 500',6,'3 medium','Tahun kendaraan: 2023+','MPV luxury untuk perjalanan privat.','Pilihan MPV luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.',3500000,3500000,''),
  ('Toyota','Hiace Premio','minivan','hiace-premio','Hiace Premio',11,'10–12 tas/koper kabin','Tahun kendaraan: 2022+','Minibus untuk perjalanan rombongan dan keluarga besar.','Kendaraan minibus untuk perjalanan rombongan dengan kapasitas hingga sebelas penumpang.',1200000,1200000,''),
  ('Toyota','Hiace Commuter','minivan','hiace-commuter','Hiace Commuter',14,'Bagasi terbatas sesuai kursi','Tahun kendaraan: 2020+','Minibus untuk perjalanan rombongan.','Kendaraan minibus untuk perjalanan rombongan dan kebutuhan wisata bersama di Bali.',1100000,900000,''),
  ('Isuzu','Long Elf','minivan','long-elf','Isuzu Long Elf',19,'Bagasi luas untuk rombongan','Tahun kendaraan: 2019+','Minibus untuk rombongan wisata.','Kendaraan untuk perjalanan rombongan wisata dengan kapasitas hingga sembilan belas penumpang.',1300000,1300000,''),
  ('Bus Pariwisata','Bus 25 Seat','bus','bus-25','Bus 25 Seat',25,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas dua puluh lima penumpang.',2000000,2000000,''),
  ('Bus Pariwisata','Bus 30 Seat','bus','bus-30','Bus 30 Seat',30,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh penumpang.',2200000,2200000,''),
  ('Bus Pariwisata','Bus 35 Seat','bus','bus-35','Bus 35 Seat',35,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh lima penumpang.',2500000,2500000,''),
  ('Bus Pariwisata','Bus 40 Seat','bus','bus-40','Bus 40 Seat',40,'Bagasi bawah bus','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan besar.','Pilihan bus pariwisata untuk perjalanan rombongan besar dengan kapasitas empat puluh penumpang.',3000000,3000000,'')
),
models AS (
  INSERT INTO fleet_vehicle_models(make,model,passenger_capacity,luggage_capacity,public_features,status,category_id)
  SELECT s.make,s.model,s.capacity,jsonb_build_object('label',s.luggage),'[]'::jsonb,'active',c.id
  FROM vehicle_seed s JOIN fleet_vehicle_categories c ON c.slug=s.category_slug
  WHERE NOT EXISTS (
    SELECT 1 FROM fleet_vehicle_models m
    WHERE lower(m.make)=lower(s.make) AND lower(m.model)=lower(s.model)
  )
  RETURNING id,make,model
)
UPDATE fleet_vehicle_models m
SET status='active',
    passenger_capacity=s.capacity,
    luggage_capacity=jsonb_build_object('label',s.luggage),
    category_id=c.id,
    updated_at=NOW()
FROM vehicle_seed s
JOIN fleet_vehicle_categories c ON c.slug=s.category_slug
WHERE lower(m.make)=lower(s.make) AND lower(m.model)=lower(s.model);

WITH vehicle_seed(make,model,category_slug,code,name,capacity,luggage,year_label,summary,description,normal_price,sale_price,image_url) AS (
  VALUES
  ('Toyota','Calya','reguler','calya','Toyota Calya',6,'3 medium','Tahun kendaraan: 2022+','Mobil ringkas untuk perjalanan praktis bersama keluarga kecil.','Pilihan kendaraan ringkas untuk perjalanan harian dan kebutuhan wisata keluarga kecil di Bali.',650000,625000,'./assets/images/toyota-calya.webp'),
  ('Toyota','Avanza','reguler','avanza','Toyota Avanza',6,'3 medium','Tahun kendaraan: 2022+','Pilihan serbaguna untuk perjalanan keluarga dan aktivitas di Bali.','MPV serbaguna untuk perjalanan keluarga, penjemputan, dan aktivitas wisata di Bali.',700000,650000,''),
  ('Suzuki','Ertiga','reguler','ertiga','Suzuki Ertiga',6,'3 medium','Tahun kendaraan: 2022+','MPV keluarga untuk perjalanan harian dan kebutuhan wisata.','Pilihan MPV untuk perjalanan keluarga dan aktivitas wisata dengan rute yang fleksibel.',700000,700000,''),
  ('Toyota','Rush','reguler','rush','Toyota Rush',6,'3 medium','Tahun kendaraan: 2022+','SUV keluarga untuk menjelajahi berbagai area di Bali.','SUV untuk perjalanan keluarga dan wisata di Bali. Kapasitas dan kebutuhan bagasi mengikuti informasi kendaraan.',750000,750000,''),
  ('Mitsubishi','Xpander','premium','xpander','Mitsubishi Xpander',7,'3 medium','Tahun kendaraan: 2022+','MPV modern untuk perjalanan keluarga dan rombongan kecil.','MPV untuk perjalanan keluarga dan rombongan kecil yang mengutamakan ruang kabin.',800000,800000,''),
  ('Toyota','Innova Reborn','premium','reborn','Innova Reborn',7,'3 medium','Tahun kendaraan: 2021+','MPV untuk perjalanan keluarga dengan ruang lebih lega.','Pilihan MPV untuk perjalanan wisata keluarga, penjemputan, dan perjalanan privat di Bali.',950000,825000,''),
  ('Toyota','Innova Zenix','premium','zenix','Innova Zenix',7,'3 medium','Tahun kendaraan: 2023+','MPV modern untuk perjalanan wisata keluarga.','MPV untuk perjalanan privat dan wisata keluarga di Bali.',1200000,1200000,''),
  ('Toyota','Fortuner','premium','fortuner','Toyota Fortuner',7,'3 medium','Tahun kendaraan: 2023+','SUV premium untuk perjalanan pribadi dan keluarga.','SUV untuk perjalanan privat dan wisata dengan kapasitas hingga tujuh penumpang.',1400000,1400000,''),
  ('Denza','Denza','luxury','denza','Denza',6,'3 medium','Tahun kendaraan: 2023+','Pilihan kendaraan luxury untuk perjalanan privat.','Kendaraan kategori luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.',2500000,2500000,''),
  ('Toyota','Alphard','luxury','alphard','Toyota Alphard',6,'3 medium','Tahun kendaraan: 2023+','MPV luxury untuk perjalanan keluarga dan tamu khusus.','MPV luxury untuk perjalanan privat, keluarga, dan penjemputan tamu.',2800000,2800000,''),
  ('Lexus','LM 500','luxury','lexus-lm','Lexus LM 500',6,'3 medium','Tahun kendaraan: 2023+','MPV luxury untuk perjalanan privat.','Pilihan MPV luxury untuk perjalanan pribadi dan kebutuhan transportasi eksklusif.',3500000,3500000,''),
  ('Toyota','Hiace Premio','minivan','hiace-premio','Hiace Premio',11,'10–12 tas/koper kabin','Tahun kendaraan: 2022+','Minibus untuk perjalanan rombongan dan keluarga besar.','Kendaraan minibus untuk perjalanan rombongan dengan kapasitas hingga sebelas penumpang.',1200000,1200000,''),
  ('Toyota','Hiace Commuter','minivan','hiace-commuter','Hiace Commuter',14,'Bagasi terbatas sesuai kursi','Tahun kendaraan: 2020+','Minibus untuk perjalanan rombongan.','Kendaraan minibus untuk perjalanan rombongan dan kebutuhan wisata bersama di Bali.',1100000,900000,''),
  ('Isuzu','Long Elf','minivan','long-elf','Isuzu Long Elf',19,'Bagasi luas untuk rombongan','Tahun kendaraan: 2019+','Minibus untuk rombongan wisata.','Kendaraan untuk perjalanan rombongan wisata dengan kapasitas hingga sembilan belas penumpang.',1300000,1300000,''),
  ('Bus Pariwisata','Bus 25 Seat','bus','bus-25','Bus 25 Seat',25,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas dua puluh lima penumpang.',2000000,2000000,''),
  ('Bus Pariwisata','Bus 30 Seat','bus','bus-30','Bus 30 Seat',30,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh penumpang.',2200000,2200000,''),
  ('Bus Pariwisata','Bus 35 Seat','bus','bus-35','Bus 35 Seat',35,'Kompartemen bagasi','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan.','Pilihan bus pariwisata untuk perjalanan rombongan dengan kapasitas tiga puluh lima penumpang.',2500000,2500000,''),
  ('Bus Pariwisata','Bus 40 Seat','bus','bus-40','Bus 40 Seat',40,'Bagasi bawah bus','Tahun kendaraan: 2017+','Bus pariwisata untuk rombongan besar.','Pilihan bus pariwisata untuk perjalanan rombongan besar dengan kapasitas empat puluh penumpang.',3000000,3000000,'')
)
INSERT INTO catalog_products(product_type,commercial_group,slug,name,status,summary,content,fleet_vehicle_model_id,published_at)
SELECT 'car_rental','rental_with_driver','sewa-mobil-'||s.code||'-bali',s.name,'published',s.summary,
  jsonb_build_object(
    'vehicle_code',s.code,
    'category_slug',s.category_slug,
    'passenger_capacity',s.capacity,
    'luggage',s.luggage,
    'year_label',s.year_label,
    'description',s.description,
    'image_url',s.image_url,
    'image_alt',s.name||' untuk sewa mobil di Bali',
    'detail_template','vehicle'
  ),m.id,NOW()
FROM vehicle_seed s
JOIN fleet_vehicle_models m ON lower(m.make)=lower(s.make) AND lower(m.model)=lower(s.model)
WHERE NOT EXISTS (SELECT 1 FROM catalog_products p WHERE p.slug='sewa-mobil-'||s.code||'-bali')
ON CONFLICT (slug) DO NOTHING;

-- Preserve the existing Calya self-drive option as its own commercial product.
INSERT INTO catalog_products(product_type,commercial_group,slug,name,status,summary,content,fleet_vehicle_model_id,published_at)
SELECT 'car_rental','rental_self_drive','sewa-mobil-calya-lepas-kunci-bali','Toyota Calya Lepas Kunci','published',
 'Sewa Toyota Calya lepas kunci di Bali untuk penggunaan mandiri.',
 jsonb_build_object('vehicle_code','calya','category_slug','reguler','passenger_capacity',6,'luggage','3 medium','description','Toyota Calya untuk penggunaan mandiri. Durasi sewa dan persyaratan mengikuti ketentuan lepas kunci Bali Trans.','image_url','./assets/images/toyota-calya.webp','detail_template','vehicle'),
 m.id,NOW()
FROM fleet_vehicle_models m
WHERE lower(m.make)='toyota' AND lower(m.model)='calya'
AND NOT EXISTS(SELECT 1 FROM catalog_products p WHERE p.slug='sewa-mobil-calya-lepas-kunci-bali')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO catalog_chauffeur_rental_terms(
 product_id,included_duration_minutes,maximum_duration_minutes,operating_start,operating_end,
 booking_cutoff_minutes,service_areas,pickup_policy,inclusions,exclusions,
 fuel_included,parking_included,toll_included,driver_included
)
SELECT p.id,720,720,'06:00','23:00',0,'[]'::jsonb,
 'Penjemputan dan pengantaran mengikuti titik yang disepakati saat pemesanan di area layanan Bali.',
 '["Mobil pribadi","Supir Muslim profesional","BBM","Parkir","Tol","Durasi layanan 12 jam per hari"]'::jsonb,
 '[]'::jsonb,TRUE,TRUE,TRUE,TRUE
FROM catalog_products p
WHERE p.product_type='car_rental' AND p.commercial_group='rental_with_driver'
ON CONFLICT (product_id) DO NOTHING;

WITH vehicle_rates(code,normal_price,sale_price) AS (
 VALUES
 ('calya',650000,625000),('avanza',700000,650000),('ertiga',700000,700000),
 ('rush',750000,750000),('xpander',800000,800000),('reborn',950000,825000),
 ('zenix',1200000,1200000),('fortuner',1400000,1400000),('denza',2500000,2500000),
 ('alphard',2800000,2800000),('lexus-lm',3500000,3500000),('hiace-premio',1200000,1200000),
 ('hiace-commuter',1100000,900000),('long-elf',1300000,1300000),('bus-25',2000000,2000000),
 ('bus-30',2200000,2200000),('bus-35',2500000,2500000),('bus-40',3000000,3000000)
)
INSERT INTO pricing_rates(product_id,label,amount,compare_at_amount,currency,rate_unit,status)
SELECT p.id,'Per hari',v.sale_price,CASE WHEN v.sale_price<v.normal_price THEN v.normal_price ELSE NULL END,'IDR','per_day','active'
FROM vehicle_rates v
JOIN catalog_products p ON p.slug='sewa-mobil-'||v.code||'-bali'
WHERE NOT EXISTS (SELECT 1 FROM pricing_rates r WHERE r.product_id=p.id AND r.status='active');

INSERT INTO pricing_rates(product_id,label,amount,currency,rate_unit,status)
SELECT p.id,'Lepas Kunci',250000,'IDR','per_day','active'
FROM catalog_products p
WHERE p.slug='sewa-mobil-calya-lepas-kunci-bali'
AND NOT EXISTS(SELECT 1 FROM pricing_rates r WHERE r.product_id=p.id AND r.status='active');


