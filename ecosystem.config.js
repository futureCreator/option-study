module.exports = {
  apps: [
    {
      name: "option-study",
      script: "node_modules/.bin/next",
      args: "start -p 3104 -H 127.0.0.1",
      cwd: __dirname,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
