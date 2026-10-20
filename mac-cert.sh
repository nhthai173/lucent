#!/usr/bin/env bash
# macOS, chạy một lần: tạo chứng chỉ ký code tự ký "Lucent Local" trong login keychain. install.sh dùng nó để ký lại Zalo,
# nhờ đó danh tính code không đổi giữa các lần cài và macOS không hỏi lại quyền / không reset danh sách Focus.
set -e
N=${ZG_SIGN:-Lucent Local}; t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
security find-certificate -c "$N" >/dev/null 2>&1 && { echo "Đã có chứng chỉ \"$N\"."; exit 0; }
openssl req -x509 -newkey rsa:2048 -nodes -days 3650 -subj "/CN=$N" -addext "keyUsage=critical,digitalSignature" -addext "extendedKeyUsage=critical,codeSigning" -keyout "$t/k.pem" -out "$t/c.pem" 2>/dev/null
openssl pkcs12 -export -inkey "$t/k.pem" -in "$t/c.pem" -out "$t/c.p12" -passout pass:zg -legacy 2>/dev/null || openssl pkcs12 -export -inkey "$t/k.pem" -in "$t/c.pem" -out "$t/c.p12" -passout pass:zg
security import "$t/c.p12" -k ~/Library/Keychains/login.keychain-db -P zg -T /usr/bin/codesign
echo "Xong. Chạy ./install.sh; lần đầu macOS có thể hỏi quyền dùng khoá, chọn Always Allow."
