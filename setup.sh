#!/bin/bash

# Copy the .env.example file if .env does not already exist.
if ! [[ -f .env ]]; then
  cp .env.example .env
fi

# Copy the paths.example file if paths.js does not already exist.
if ! [[ -f paths.js ]]; then
  cp paths.example.js paths.js
fi
