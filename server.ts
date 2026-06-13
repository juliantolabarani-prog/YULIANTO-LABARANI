import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

// Set up middlewares
app.use(express.json({ limit: "20mb" }));

// Initialize Google GenAI securely on the server-side
let ai: GoogleGenAI | null = null;
if (process.env.GEMINI_API_KEY) {
  ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
} else {
  console.warn("WARNING: GEMINI_API_KEY environment variable is not set!");
}

// Helper to assert GenAI is ready
function getAi(): GoogleGenAI {
  if (!ai) {
    throw new Error("Sistem AI belum siap. Harap konfigurasikan GEMINI_API_KEY pada panel Secrets.");
  }
  return ai;
}

// Endpoint status/health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    time: new Date().toISOString(),
    aiReady: !!ai,
    curriculum: "Kurikulum Merdeka 2026 (TK/PAUD)"
  });
});

/**
 * 1. API UNTUK MENGANALISIS CATATAN ANEKDOT SECARA OTOMATIS
 * Menerima konteks dan perilaku anak, mengembalikan analisis objektif & usulan tindak lanjut
 */
app.post("/api/ai/analyze-anecdotal", async (req, res) => {
  try {
    const { activityContext, factualBehaviour, selectedElement } = req.body;

    if (!activityContext || !factualBehaviour) {
      return res.status(400).json({ error: "Konteks kegiatan dan perilaku aktual anak wajib diisi." });
    }

    const aiInstance = getAi();
    const systemPrompt = `Anda adalah ahli pedagogi PAUD (Pendidikan Anak Usia Dini) Indonesia yang berspesialisasi dalam Kurikulum Merdeka PAUD/TK terbaru tahun 2026.
Tugas Anda adalah membedah dan menganalisis perilaku aktual (faktual) seorang anak dalam sebuah catatan anekdot secara objektif, konstruktif, dan merujuk pada standar capaian pembelajaran anak usia dini.
Gunakan nada bahasa yang suportif, profesional, hangat, dan ilmiah (sesuai literatur perkembangan anak).`;

    const userPrompt = `
Lakukan analisis pedagogis terhadap data observasi berikut:
Konteks Kegiatan/Lokasi: ${activityContext}
Perilaku Teramati (Faktual): "${factualBehaviour}"
Elemen Prioritas Terpilih: ${selectedElement || 'Otomatis pilih elemen yang paling sesuai (NABP, Jati Diri, atau STEAM)'}

Berikan output dengan format JSON yang rapi dengan struktur berikut:
{
  "recommendedElement": "Pilihan salah satu koleksi singkatan elemen: 'NABP' (Nilai Agama dan Budi Pekerti) atau 'JD' (Jati Diri) atau 'STEAM' (Literasi & STEAM)",
  "subElement": "Nama sub-elemen spesifik yang terbukti dari tindakan anak tersebut",
  "pedagogicalAnalysis": "Analisis tajam deskriptif mengapa tindakan ini penting secara tumbuh kembang anak, capaian apa yang telah terlihat, dan maknanya sesuai Kurikulum Merdeka 2026",
  "recommendedAction": "Usulan tindak lanjut spesifik yang hangat untuk guru di sekolah untuk menstimulasi atau merespons tindakan anak tersebut secara langsung"
}`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["recommendedElement", "subElement", "pedagogicalAnalysis", "recommendedAction"],
          properties: {
            recommendedElement: { type: Type.STRING, description: "NABP atau JD atau STEAM" },
            subElement: { type: Type.STRING },
            pedagogicalAnalysis: { type: Type.STRING },
            recommendedAction: { type: Type.STRING }
          }
        }
      }
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Error analyzing anecdotal:", error);
    res.status(500).json({ error: error.message || "Gagal menghubungi modul kecerdasan buatan" });
  }
});

/**
 * 2. API UNTUK MENGANALISIS HASIL KARYA (PORTOFOLIO) ANAK
 * Menerima deskripsi karya & ucapan anak tentang karyanya, mengembalikan analisis saintifik/seni & saran stimulasi
 */
app.post("/api/ai/analyze-portfolio", async (req, res) => {
  try {
    const { title, activityContext, factualDescription, selectedElement } = req.body;

    if (!activityContext || !factualDescription) {
      return res.status(400).json({ error: "Konteks kegiatan dan deskripsi karya anak wajib diisi." });
    }

    const aiInstance = getAi();
    const systemPrompt = `Anda adalah instruktur ahli PAUD yang mendalami analisis Hasil Karya (Portofolio) anak berdasarkan filosofi Reggio Emilia dan Kurikulum Merdeka 2026 PAUD Indonesia.
Tugas Anda adalah merumuskan analisis tumbuh kembang anak dari karya fisik/ucapan anak tentang karyanya secara mendalam.`;

    const userPrompt = `
Analisis karya anak berikut:
Nama Karya: ${title || 'Tanpa Judul'}
Konteks Kegiatan/Proyek: ${activityContext}
Deskripsi Karya/Omongan Anak: "${factualDescription}"
Elemen Kurikulum Prioritas: ${selectedElement || 'Sesuai dengan konten karya (NABP/JD/STEAM)'}

Berikan output dengan format JSON yang rapi dengan struktur berikut:
{
  "recommendedElement": "NABP, JD, atau STEAM",
  "artisticDescription": "Bedah karya anak dari kacamata kreativitas, keuletan, penguasaan motorik halus, atau metode eksekusi",
  "developmentalMilestones": "Kompetensi dasar apa saja yang berhasil diraih anak melalui karya ini (misalnya ketahanan fisik, pemahaman spasial, sensori motorik, atau logika simbolik)",
  "pedagogicalReflections": "Analisis pedagogis komprehensif untuk mendokumentasikan hasil belajar sesuai Kurikulum Merdeka 2026",
  "nextStepStimulation": "Saran langkah stimulasi lanjutan yang konkret bagi guru/orang tua demi meningkatkan daya cipta sang anak"
}`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["recommendedElement", "artisticDescription", "developmentalMilestones", "pedagogicalReflections", "nextStepStimulation"],
          properties: {
            recommendedElement: { type: Type.STRING },
            artisticDescription: { type: Type.STRING },
            developmentalMilestones: { type: Type.STRING },
            pedagogicalReflections: { type: Type.STRING },
            nextStepStimulation: { type: Type.STRING }
          }
        }
      }
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Error analyzing portfolio:", error);
    res.status(500).json({ error: error.message || "Gagal menganalisis portofolio hasil karya anak." });
  }
});

/**
 * 3. API UNTUK MENYUSUN NARASI RAPOR SECARA MATANG & AKURAT
 * Mengumpulkan rangkuman checklist harian, catatan anekdot, dan portofolio anak
 * guna menyusun narasi deskriptif rapor semester akhir Kurikulum Merdeka 2026 (TK/PAUD).
 */
app.post("/api/ai/generate-rapor-narrative", async (req, res) => {
  try {
    const { studentName, groupName, anecdotes, portfolioList, checklistSummary } = req.body;

    if (!studentName) {
      return res.status(400).json({ error: "Nama anak wajib diisi." });
    }

    const aiInstance = getAi();
    const systemPrompt = `Anda adalah Kepala Sekolah dan tim perumus utama Laporan Rapor Perkembangan Anak (Laporan Sumatif) TK/PAUD Kurikulum Merdeka 2026 Kemendikbudristek RI.
Gaya penyusunan narasi rapor Kurikulum Merdeka PAUD HARUS mematuhi aturan berikut:
1. Menggunakan NADA YANG SANGAT POSITIF, APRESIATIF, DAN PENUH KASIH SAYANG, menyoroti kekuatan anak terlebih dahulu sebelum menjabarkan area yang membutuhkan stimulasi lanjutan.
2. Membawa rasa personal dengan menyebut nama panggilan anak ("Ananda Fatih" atau "Aisyah") secara ramah.
3. Struktur narasi tidak boleh dingin atau sekakar rincian angka, melainkan mengalir menceritakan peristiwa atau kejadian konkret (mengintegrasikan anekdot dan deskripsi hasil karya riil).
4. Menyebutkan dengan jelas elemen pencapaian yang tumbuh dan memberikan saran stimulasi spesifik di bagian akhir tiap elemen.`;

    const userPrompt = `
Susunlah narasi deskriptif rapor setengah tahunan (Semester) resmi untuk anak ini berdasarkan rangkuman observasi berikut:

--- DATA ANAK ---
Nama Anak: ${studentName}
Kelompok/Usia: ${groupName}

--- DATA REKAP OBSERVASI GURU SELAMA 1 SEMESTER ---
1. Catatan Anekdot Terpilih (Konteks & Perilaku Faktual):
${JSON.stringify(anecdotes || [], null, 2)}

2. Hasil Karya / Portofolio Seni & STEAM Terpilih:
${JSON.stringify(portfolioList || [], null, 2)}

3. Rekap Penilaian Checklist Perkembangan:
${JSON.stringify(checklistSummary || {}, null, 2)}

--- TARGET OUTPUT ---
Harap hasilkan 3 narasi deskriptif lengkap yang siap disalin untuk rapor Kurikulum Merdeka 2026, mencakup:
1. Elemen Nilai Agama dan Budi Pekerti (NABP): Minimal 3 kalimat, menceritakan perilaku kebaikan, kedamaian, ritual ibadah, keramahtamahan, toleransi, atau kecintaan pada lingkungan sekolah.
2. Elemen Jati Diri (JD): Minimal 3 kalimat, menceritakan stabilitas kematangan emosional, kemandirian bersosial-emosi, kebugaran fisik, kekuatan motorik kasar, kelincahan motorik halus, dan kebanggaan sebagai anak Indonesia.
3. Elemen Literasi & STEAM: Minimal 3 kalimat, menceritakan kompetensi reseptif deskriptif verbal anak, ketertarikan pada bentuk lambang aksara/tulisan, nalar matematika kuantitatif awal, kreativitas membuat konstruksi teknik/rekayasa dari mainan balok, mengoperasikan peralatan teknologi secara bijak, dan mengekspresikan imajinasi artistik lewat media seni visual atau musik tradisional.
4. Refleksi & Saran Guru (Rekomendasi Kolaborasi Rumah-Sekolah): Kesimpulan keseluruhan dan tips stimulasi praktis terarah untuk orang tua di rumah agar selaras dengan pembelajaran di sekolah.

Berikan output dengan format JSON struktural presisi berikut:
{
  "nabpNarrative": "Teks narasi deskriptif yang mengalir hangat dan berdasar fakta untuk Elemen-1 Nilai Agama & Budi Pekerti",
  "jatiDiriNarrative": "Teks narasi deskriptif yang mengalir hangat dan berdasar fakta untuk Elemen-2 Jati Diri",
  "steamNarrative": "Teks narasi deskriptif yang mengalir hangat dan berdasar fakta untuk Elemen-3 Literasi, Sains, Teknologi, Rekayasa, dan Seni",
  "teacherReflection": "Refleksi guru penutup sekaligus rekomendasi kolaborasi interaktif yang harmonis dengan orang tua di rumah"
}`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["nabpNarrative", "jatiDiriNarrative", "steamNarrative", "teacherReflection"],
          properties: {
            nabpNarrative: { type: Type.STRING },
            jatiDiriNarrative: { type: Type.STRING },
            steamNarrative: { type: Type.STRING },
            teacherReflection: { type: Type.STRING }
          }
        }
      }
    });

    const resultText = response.text || "{}";
    res.json(JSON.parse(resultText.trim()));
  } catch (error: any) {
    console.error("Error writing report narratives:", error);
    res.status(500).json({ error: error.message || "Gagal meramu draf laporan sumatif rapor anak." });
  }
});

// Serve compiled assets in production, and configure Vite in development
async function bootstrapServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULL-STACK PORT 3000] Server running, listening on http://0.0.0.0:${PORT}`);
  });
}

bootstrapServer().catch((err) => {
  console.error("Critical: Failed to launch full stack server", err);
  process.exit(1);
});
