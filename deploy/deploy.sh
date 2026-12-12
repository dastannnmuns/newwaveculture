#!/usr/bin/env bash
# newwave.website-ті Cloudflare Pages (newwavest) жобасына жариялау.
# Сайт файлдары KV-ге (SITE) жүктеледі, _worker.js оларды береді және /api/* бэкендін іске қосады.
# Қажет: CLOUDFLARE_API_TOKEN (немесе прокси енгізетін токен), node, python3, curl.
set -euo pipefail
ACC=42b4dbac9849abbec9bf3f8cdba3f17b
PROJ=newwavest
SITE_NS=53f505cb3d824d67804bfcc080571fab
ROOT=$(cd "$(dirname "$0")/.." && pwd)
V=$(git -C "$ROOT" rev-parse --short HEAD)
TMP=$(mktemp -d)
AUTH=()
[ -n "${CLOUDFLARE_API_TOKEN:-}" ] && AUTH=(-H "Authorization: Bearer $CLOUDFLARE_API_TOKEN")

mkdir -p "$TMP/site" && git -C "$ROOT" archive HEAD | tar -x -C "$TMP/site"
( cd "$TMP/site" && rm -rf instagram bot functions deploy CLOUDFLARE.md && find . -maxdepth 1 -name '*.zip' -delete )

sed "s#__VERSION__#$V#" "$ROOT/deploy/worker.js" > "$TMP/entry.js"
sed -i "s#\.\./functions/api/#$ROOT/functions/api/#" "$TMP/entry.js"
npx --yes esbuild@0.24.0 "$TMP/entry.js" --bundle --format=esm --platform=neutral --outfile="$TMP/_worker.js"

python3 - "$TMP/site" "$V" > "$TMP/bulk.json" <<'PY'
import os,sys,base64,json
root,v=sys.argv[1],sys.argv[2];out=[]
for d,_,fs in os.walk(root):
    for f in fs:
        p=os.path.join(d,f);k=os.path.relpath(p,root).replace(os.sep,'/')
        out.append({"key":v+":"+k,"value":base64.b64encode(open(p,'rb').read()).decode(),"base64":True})
json.dump(out,sys.stdout)
PY
curl -sf "${AUTH[@]}" -X PUT "https://api.cloudflare.com/client/v4/accounts/$ACC/storage/kv/namespaces/$SITE_NS/bulk" \
  -H 'content-type: application/json' --data-binary @"$TMP/bulk.json" | grep -q '"success": *true'
curl -sf "${AUTH[@]}" -X POST "https://api.cloudflare.com/client/v4/accounts/$ACC/pages/projects/$PROJ/deployments" \
  -F 'manifest={}' -F 'branch=main' -F "commit_message=deploy $V" -F "commit_hash=$(git -C "$ROOT" rev-parse HEAD)" \
  -F "_worker.js=@$TMP/_worker.js;filename=_worker.js;type=application/javascript+module" | python3 -c "import sys,json;r=json.load(sys.stdin)['result'];print('OK',r['id'],r['url'])"
rm -rf "$TMP"
