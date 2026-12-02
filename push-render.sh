#!/data/data/com.termux/files/usr/bin/bash
git add .
git commit -m "Render update: $(date '+%Y-%m-%d %H:%M:%S')"
git push -u origin main

REPO_URL=$(gh repo view --json url -q .url)
echo ""
echo "✅ Kode terkirim! Link pantau render:"
echo "👉 $REPO_URL/actions"
echo ""

sleep 3
echo "⏳ Menunggu server GitHub selesai merender..."
gh run watch --exit-status && \
gh run download -n hasil-render-mp4 -D /sdcard/Download/ && \
echo "🎉 Selesai! Cek file video.mp4 di folder Download HP kamu."
