#!/bin/bash
# Test Core Service Health Endpoint

echo "🔍 Testing Core Service Health Endpoint..."
echo ""

CORE_SERVICE_URL=${CORE_SERVICE_URL:-"http://localhost:3000"}

echo "Testing: $CORE_SERVICE_URL/api/v1/health"
echo ""

response=$(curl -s -w "\n%{http_code}" "$CORE_SERVICE_URL/api/v1/health")
http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "200" ]; then
    echo "✅ Health check PASSED (HTTP $http_code)"
    echo ""
    echo "Response:"
    echo "$body" | jq '.' 2>/dev/null || echo "$body"
    exit 0
else
    echo "❌ Health check FAILED (HTTP $http_code)"
    echo ""
    echo "Response:"
    echo "$body"
    exit 1
fi
