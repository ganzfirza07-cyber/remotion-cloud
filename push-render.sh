#!/data/data/com.termux/files/usr/bin/bash
git add .
git commit -m "Render update: $(date '+%Y-%m-%d %H:%M:%S')"
git push -u origin main

REPO_URL=$(gh repo view --json url -q .url)
echo ""
echo "✅ Kode terkirim! Link pantau render:"
echo "👉 $REPO_URL/actions"
echo ""

sleep 4
RUN_ID=$(gh run list -L 1 --json databaseId -q '.[0].databaseId')
echo "⏳ Memantau render otomatis (ID: $RUN_ID)..."
gh run watch "$RUN_ID" --exit-status && \
rm -f /sdcard/Download/video.mp4 && gh run download "$RUN_ID" -n hasil-render-mp4 -D /sdcard/Download/ && \
echo "🎉 Selesai! Video tersimpan di /sdcard/Download/video.mp4"
