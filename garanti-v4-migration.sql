-- Biga Tamir — Garanti Modülü v4 Migration
-- Supabase SQL Editor'da çalıştırın

-- bt_garantiler tablosu (yoksa oluştur)
CREATE TABLE IF NOT EXISTS bt_garantiler (
  id BIGSERIAL PRIMARY KEY,
  is_id BIGINT REFERENCES bt_isler(id) ON DELETE CASCADE,
  tur TEXT NOT NULL,
  sure_ay INTEGER NOT NULL DEFAULT 12,
  baslangic DATE NOT NULL,
  bitis_tarihi DATE,
  uzatildi_mi BOOLEAN DEFAULT FALSE,
  uzatma_ucreti NUMERIC(10,2),
  son_hatirlatma DATE,
  durum TEXT DEFAULT 'aktif',
  notlar TEXT,
  garanti_kapsamı TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Garanti ayarları için bt_ayarlar'a key (upsert ile JS tarafından eklenir)
-- Aşağıdaki satır opsiyonel — varsayılan değerleri başlangıçta set eder
INSERT INTO bt_ayarlar (key, value)
VALUES ('garanti_ayarlar', '{"sureler":[3,6,12,24],"uzatmaYuzde":10}')
ON CONFLICT (key) DO NOTHING;

-- İndeks (performans)
CREATE INDEX IF NOT EXISTS idx_bt_garantiler_is_id ON bt_garantiler(is_id);
CREATE INDEX IF NOT EXISTS idx_bt_garantiler_durum ON bt_garantiler(durum);
CREATE INDEX IF NOT EXISTS idx_bt_garantiler_bitis ON bt_garantiler(bitis_tarihi);
