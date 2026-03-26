#!/bin/bash
cd ~/indio
echo "Creating configuration file..."
cat > .env << 'ENDENV'
NODE_ENV=production
PORT=5000
CLAUDE_API_KEY=sk-ant-xxxxx
TWILIO_ACCOUNT_SID=AC...
TWILIO_AUTH_TOKEN=your_token
TWILIO_PHONE_NUMBER=+1XXXXXXXXXX
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=xxxx xxxx xxxx xxxx
DATABASE_URL=postgresql://...
ENDENV
echo "Config file created!"
echo "Now edit .env and add your Claude API key"
