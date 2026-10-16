#!/bin/bash
if [ ! -f /config/.storage/onboarding ]; then
echo Creating test container config
hass --script ensure_config -c /config
echo Modifying config to skip onboarding and setup
hass --script auth -c /config add mosaic mosaic
mkdir -p /config/.storage
cat > /config/.storage/onboarding << EOF
{
  "version": 4,
  "minor_version": 1,
  "key": "onboarding",
  "data": {
    "done": [
      "user",
      "core_config",
      "analytics",
      "integration"
    ]
  }
}
EOF

cat > /config/.storage/core.config << EOF
{
  "version": 1,
  "minor_version": 4,
  "key": "core.config",
  "data": {
    "latitude": 0.0,
    "longitude": 0.0,
    "elevation": 0,
    "radius": 5,
    "unit_system_v2": "metric",
    "location_name": "Home",
    "time_zone": "Europe/Amsterdam"
  }
}
EOF

cat > /config/configuration.yaml << EOF
demo:

homeassistant:
  auth_providers:
    - type: trusted_networks
      trusted_networks:
        - 0.0.0.0/0
      trusted_users:
        0.0.0.0/0:
          - 23f7020128014257b6927d96ac1c0100
      allow_bypass_login: true
    - type: homeassistant
frontend:
  extra_module_url:
    - http://localhost:4000/mosaic.js

EOF
cat > /config/.storage/auth << EOF
{
  "version": 1,
  "minor_version": 1,
  "key": "auth",
  "data": {
    "users": [
      {
        "id": "934673fd0fcf4237bd188f220e192b0d",
        "group_ids": [
          "system-read-only"
        ],
        "is_owner": false,
        "is_active": true,
        "name": "Home Assistant Content",
        "system_generated": true,
        "local_only": false
      },
      {
        "id": "23f7020128014257b6927d96ac1c0100",
        "group_ids": [
          "system-admin"
        ],
        "is_owner": false,
        "is_active": true,
        "name": "mosaic",
        "system_generated": false,
        "local_only": false
      }
    ],
    "groups": [
      {
        "id": "system-admin",
        "name": "Administrators"
      },
      {
        "id": "system-users",
        "name": "Users"
      },
      {
        "id": "system-read-only",
        "name": "Read Only"
      }
    ],
    "credentials": [
      {
        "id": "2eb071f957aa4b00818a010c42671f7b",
        "user_id": "23f7020128014257b6927d96ac1c0100",
        "auth_provider_type": "homeassistant",
        "auth_provider_id": null,
        "data": {
          "username": "mosaic"
        }
      }
    ],
    "refresh_tokens": []
  }
}
EOF
cat > /config/.storage/lovelace_resources << EOF

EOF
else
echo Container configuration exists, skipping creating it.
fi
echo Launching homeassistant
hass -c /config
