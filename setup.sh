#!/bin/bash

# Copy the .env.example file if .env does not already exist.
if ! [[ -f .env ]]; then
  cp .env.example .env
fi

# Copy the paths.example file if paths.js does not already exist.
if ! [[ -f paths.js ]]; then
  cp paths.example.js paths.js
fi

# Copy the config.example file if config.js does not already exist.
if ! [[ -f config.js ]]; then
  cp config.example.js config.js
fi

# Copy the viewports.example file if viewports.js does not already exist.
if ! [[ -f viewports.js ]]; then
  cp viewports.example.js viewports.js
fi
