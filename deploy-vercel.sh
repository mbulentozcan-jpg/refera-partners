#!/bin/bash

# Refera Partners - Vercel Deployment Script
# Bu script web sitenizi otomatik olarak Vercel'e deploy eder

echo "🚀 Refera Partners - Vercel Deployment"
echo "========================================"
echo ""

# Renk kodları
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Vercel CLI kontrolü
if ! command -v vercel &> /dev/null
then
    echo -e "${RED}❌ Vercel CLI bulunamadı.${NC}"
    echo "📦 Yükleniyor..."
    npm install -g vercel
    echo -e "${GREEN}✅ Vercel CLI yüklendi!${NC}"
    echo ""
fi

# Build
echo -e "${BLUE}📦 Build başlıyor...${NC}"
npm run build

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Build başarılı!${NC}"
    echo ""
else
    echo -e "${RED}❌ Build başarısız oldu!${NC}"
    exit 1
fi

# Deploy
echo -e "${BLUE}🚀 Vercel'e deploy ediliyor...${NC}"
echo ""
vercel --prod

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}✅ Deployment başarılı!${NC}"
    echo ""
    echo "🎉 Web siteniz yayında!"
    echo "🌐 URL'nizi yukarıda görebilirsiniz."
    echo ""
else
    echo -e "${RED}❌ Deployment başarısız oldu!${NC}"
    exit 1
fi
