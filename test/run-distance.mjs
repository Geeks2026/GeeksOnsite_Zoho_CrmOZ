#!/usr/bin/env node
// Simple test runner for getDrivingDistanceAndDuration
// Loads .env (if present) and calls the function with example coordinates.
import 'dotenv/config';
import { getDrivingDistanceAndDuration } from '../helper.js';

(async () => {
  try {
    const origLat = 37.7749; // San Francisco
    const origLng = -122.4194;
    const dests = [
      { latitude: 37.8715, longitude: -122.2730 } // Berkeley
    ];

    const result = await getDrivingDistanceAndDuration(origLat, origLng, dests);
    console.log('Test result:');
    console.log(JSON.stringify(result, null, 2));
  } catch (err) {
    console.error('Test failed:', err);
    process.exitCode = 1;
  }
})();
