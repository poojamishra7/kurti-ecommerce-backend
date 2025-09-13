module.exports = {
  apps: [
    {
      name: "kurti-ecommerce",
      script: "dist/index.js",
      instances: "max",
      exec_mode: "cluster",
      env: {
        NODE_ENV: "production"
      }
    }
  ]
};
