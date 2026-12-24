/* config-overrides.js */
const { override, addBabelPlugin } = require('customize-cra')
const WebpackDevServer = require('webpack-dev-server')

const webpack = override(addBabelPlugin(['@babel/plugin-proposal-pipeline-operator', { proposal: 'minimal' }]), config => {
  config.ignoreWarnings = [/Failed to parse source map/]
  return config
})

// react-scripts 5 targets webpack-dev-server 4, but package.json overrides it to 5 for security fixes.
// Translate the options and the method that version 5 removed.
const devServer = createConfig => (proxy, allowedHost) => {
  const { https, onBeforeSetupMiddleware, onAfterSetupMiddleware, ...config } = createConfig(proxy, allowedHost)

  if (!WebpackDevServer.prototype.close) {
    WebpackDevServer.prototype.close = function () {
      return this.stop()
    }
  }

  return {
    ...config,
    server: https ? { type: 'https', options: https === true ? {} : https } : 'http',
    setupMiddlewares: (middlewares, server) => {
      onBeforeSetupMiddleware(server)
      onAfterSetupMiddleware({ app: { use: middleware => middlewares.push(middleware) } })
      return middlewares
    }
  }
}

module.exports = { webpack, devServer }
