#!/bin/bash
# Dựng lại toàn bộ trên máy: Word từng tài liệu + bản tổng hợp + bộ câu hỏi → PDF → trang web (thư mục docs/)
set -e
cd "$(dirname "$0")"
node build.js
(cd ../_out && soffice --headless --convert-to pdf HDNV_KiotViet_00_Tong_hop.docx HDNV_KiotViet_KT_Bo_cau_hoi_kiem_tra.docx >/dev/null 2>&1)
node mkmd.js
