#!/data/data/com.termux/files/usr/bin/bash
git add .
git commit -m "Render update: $(date '+%Y-%m-%d %H:%M:%S')"
git push -u origin main
echo "✅ Kode terkirim! Cek proses render di tab Actions repo GitHub kamu."
