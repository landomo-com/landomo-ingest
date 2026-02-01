#!/bin/bash
# Test Core Service Ingestion Endpoint

echo "🔍 Testing Core Service Ingestion Endpoint..."
echo ""

CORE_SERVICE_URL=${CORE_SERVICE_URL:-"http://localhost:3000"}
API_KEY=${CORE_SERVICE_API_KEY:-"dev_key_1"}

echo "Testing: $CORE_SERVICE_URL/api/v1/properties/ingest"
echo "API Key: $API_KEY"
echo ""

# Create test payload
cat > /tmp/test-property.json <<EOF
{
  "portal": "domain",
  "portal_id": "test-123",
  "country": "australia",
  "data": {
    "title": "Test Property - Modern 3-Bedroom Apartment",
    "price": 950000,
    "currency": "AUD",
    "property_type": "apartment",
    "transaction_type": "sale",
    "location": {
      "city": "Sydney",
      "region": "New South Wales",
      "country": "Australia",
      "postal_code": "2000",
      "coordinates": {
        "lat": -33.8688,
        "lon": 151.2093
      }
    },
    "details": {
      "bedrooms": 3,
      "bathrooms": 2,
      "sqm": 120,
      "floor": 5
    },
    "features": ["balcony", "parking", "gym", "pool"],
    "amenities": {
      "has_parking": true,
      "has_balcony": true,
      "has_pool": true
    },
    "images": ["https://example.com/image1.jpg", "https://example.com/image2.jpg"],
    "description": "Beautiful modern apartment in Sydney CBD",
    "country_specific": {
      "car_spaces": 1,
      "building_area": 120,
      "suburb": "Sydney",
      "state": "NSW"
    }
  },
  "raw_data": {
    "id": "test-123",
    "source": "test"
  }
}
EOF

echo "Sending test property..."
echo ""

response=$(curl -s -w "\n%{http_code}" \
  -X POST "$CORE_SERVICE_URL/api/v1/properties/ingest" \
  -H "Authorization: Bearer $API_KEY" \
  -H "Content-Type: application/json" \
  -d @/tmp/test-property.json)

http_code=$(echo "$response" | tail -n1)
body=$(echo "$response" | head -n-1)

if [ "$http_code" = "202" ]; then
    echo "✅ Ingestion test PASSED (HTTP $http_code - Accepted)"
    echo ""
    echo "Response:"
    echo "$body" | jq '.' 2>/dev/null || echo "$body"
    rm /tmp/test-property.json
    exit 0
else
    echo "❌ Ingestion test FAILED (HTTP $http_code)"
    echo ""
    echo "Response:"
    echo "$body"
    rm /tmp/test-property.json
    exit 1
fi
