// ─── BİGA TAMİR — MERKEZ KONFİGÜRASYON ───────────────────
// Supabase bağlantısını değiştirmek için SADECE bu dosyayı güncelleyin.
// Diğer hiçbir dosyaya dokunmaya gerek yoktur.

const BT_SU   = 'https://uptozoyunyjbyyzeieil.supabase.co';
const BT_SK   = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVwdG96b3l1bnlqYnl5emVpZWlsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM1Njg1NTAsImV4cCI6MjA4OTE0NDU1MH0.YI8uxSt67nSrJCsRdgOTqg4Cax7Rb_HDfpUbHTcxuz0';

// Her modülün kendi değişken adına uyum sağlayan takma adlar
// → Hiçbir modül dosyasının mantığına dokunulmadı

// fetch tabanlı modüller (cam-balkon, pvc-cizim)
const _SU      = BT_SU;   // cam-balkon
const _SK      = BT_SK;   // cam-balkon
const _PVC_SU  = BT_SU;   // pvc-cizim
const _PVC_SK  = BT_SK;   // pvc-cizim

// createClient tabanlı modüller (dusakabin, sineklik, is-takip, kornish, gelir-gider, stok-takip, raporlar)
const SURL     = BT_SU;
const SKEY     = BT_SK;

// gelir-gider ayrı kısa isim kullanıyor
const SU       = BT_SU;
const SK       = BT_SK;
