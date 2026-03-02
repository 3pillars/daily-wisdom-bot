#!/usr/bin/env node
/**
 * Daily Wisdom Bot
 * Integrates with OpenClaw for scheduled messaging
 */

const { formatMessage } = require('./quotes');

function generateMessage() {
  return formatMessage();
}

// CLI interface for OpenClaw cron
const args = process.argv.slice(2);

if (args.includes('--message')) {
  console.log(generateMessage());
} else {
  console.log(generateMessage());
}
