module.exports = {
  apps: [
    {
      name: 'ecommerce-backend',
      script: 'backend/server.js',
      cwd: './',
      instances: 1,
      autorestart: true,
      watch: false,
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000
        // Set MONGODB_URI as an environment variable on the host, do NOT hardcode here.
        // Example: MONGODB_URI: 'mongodb+srv://user:pass@cluster0.abcde.mongodb.net/ecommerce?retryWrites=true&w=majority'
      }
    }
  ]
};
