import asyncio
import edge_tts

SCRIPT = (
    "Laga persahabatan hari ini, MU melawan sebelas botol Yakult. "
    "Enam puluh lima mili liter. Bisa menggelinding. Dan tidak bisa lari. "
    "Formasi empat empat dua. Semuanya menghadap gawang MU. "
    "Kelihatannya gampang. Kelihatannya. "
    "Kick off. MU langsung menyerang. Bolanya ditendang, wuss, bolanya balik lagi. "
    "Menit dua puluh, kiper MU mau melempar bola. Yakult nomor sembilan menggelinding pelan ke arah dia. "
    "Bolanya masuk gawang sendiri. Satu nol untuk Yakult. "
    "Menit tiga puluh tujuh, tendangan bebas untuk MU. "
    "Temboknya lima botol Yakult berjejer rapat, bolanya berhenti di udara. Lalu pulang. Dua nol. "
    "Menit enam puluh, mati lampu. Semua Yakult kehabisan dingin. "
    "MU akhirnya cetak gol dua satu. Pemain MU selebrasi bareng petugas PLN. "
    "Lampu nyala lagi, Yakultnya juga dingin lagi. "
    "Menit delapan puluh delapan, sepak pojok, sebelas Yakult menghadap gawang. "
    "Bolanya ketiup masuk, telak menang tiga satu. "
    "Penguasaan bola MU seratus persen, dan satu-satunya gol terjadi waktu mati lampu. "
    "Pemain terbaik, Yakult nomor sembilan. "
    "Mungkin MU mending main layangan aja. Setuju?"
)

async def main():
    communicate = edge_tts.Communicate(SCRIPT, "id-ID-ArdiNeural", rate="+6%", pitch="-3Hz")
    await communicate.save("public/voice.mp3")
    print("Narasi selesai: public/voice.mp3")

asyncio.run(main())
