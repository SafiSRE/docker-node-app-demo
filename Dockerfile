# Use a small official Node image
FROM node:18-alpine

# Create app directory
WORKDIR /usr/src/app

# Copy app source
COPY index.js .

# Expose port the app listens on
EXPOSE 3000

# Default command
CMD ["node", "index.js"]
