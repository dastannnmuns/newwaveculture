#!/usr/bin/env bash
# newwave.website-ті Cloudflare Pages (newwavest) жобасына жариялау.
# Сайт файлдары KV-ге (SITE) жүктеледі, _worker.js оларды береді және /api/* бэкендін іске қосады.
# Сынақ сілтемесіне (сайтқа тимей): BRANCH=preview ./deploy/deploy.sh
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

# Файлдарды мазмұн хэші бойынша жүктейміз: тек жаңа/өзгерген файлдар жазылады (KV тегін лимиті күніне 1000 жазба).
curl -sf "${AUTH[@]}" "https://api.cloudflare.com/client/v4/accounts/$ACC/storage/kv/namespaces/$SITE_NS/keys?prefix=h:&limit=1000" > "$TMP/keys.json"
python3 - "$TMP/site" "$TMP" <<'PY'
import os,sys,base64,json,hashlib
root,tmp=sys.argv[1],sys.argv[2]
have={k["name"][2:] for k in json.load(open(tmp+"/keys.json"))["result"]}
man={};up=[]
for d,_,fs in os.walk(root):
    for f in fs:
        p=os.path.join(d,f);k=os.path.relpath(p,root).replace(os.sep,'/')
        b=open(p,'rb').read();h=hashlib.sha256(b).hexdigest()[:32];man[k]=h
        if h not in have and h not in [u["key"][2:] for u in up]:
            up.append({"key":"h:"+h,"value":base64.b64encode(b).decode(),"base64":True})
json.dump(man,open(tmp+"/manifest.json","w"),separators=(",",":"))
json.dump(up,open(tmp+"/bulk.json","w"))
print("files",len(man),"upload",len(up),file=sys.stderr)
PY
if [ "$(python3 -c "import json;print(len(json.load(open('$TMP/bulk.json'))))")" != "0" ]; then
  curl -s "${AUTH[@]}" -X PUT "https://api.cloudflare.com/client/v4/accounts/$ACC/storage/kv/namespaces/$SITE_NS/bulk" \
    -H 'content-type: application/json' --data-binary @"$TMP/bulk.json" > "$TMP/bulk.out"
  grep -q '"success": *true' "$TMP/bulk.out" || { echo "KV upload failed:"; cat "$TMP/bulk.out"; exit 1; }
fi
sed -e "s#__VERSION__#$V#" -e "s#\.\./functions/api/#$ROOT/functions/api/#" "$ROOT/deploy/worker.js" > "$TMP/entry.js"
python3 - "$TMP" <<'PY'
import sys;t=sys.argv[1];s=open(t+"/entry.js").read().replace("__MANIFEST__",open(t+"/manifest.json").read());open(t+"/entry.js","w").write(s)
PY
npx --yes esbuild@0.24.0 "$TMP/entry.js" --bundle --format=esm --platform=neutral --outfile="$TMP/_worker.js" --log-level=warning
curl -sf "${AUTH[@]}" -X POST "https://api.cloudflare.com/client/v4/accounts/$ACC/pages/projects/$PROJ/deployments" \
  -F 'manifest={}' -F "branch=${BRANCH:-main}" -F "commit_message=deploy $V" -F "commit_hash=$(git -C "$ROOT" rev-parse HEAD)" \
  -F "_worker.js=@$TMP/_worker.js;filename=_worker.js;type=application/javascript+module" | python3 -c "import sys,json;r=json.load(sys.stdin)['result'];print('OK',r['id'],r['url'])"
rm -rf "$TMP"
