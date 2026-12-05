'use strict'

const globV14 = require('glob-v14')

function glob(pattern, options, callback) {
  if (typeof options === 'function') {
    callback = options
    options = {}
  }

  const result = globV14.glob(pattern, options)
  if (typeof callback === 'function') {
    result.then((matches) => callback(null, matches), callback)
    return undefined
  }
  return result
}

Object.assign(glob, globV14)
glob.sync = globV14.globSync
module.exports = glob

// Keep named ESM imports available to consumers of the CommonJS compatibility wrapper.
module.exports.glob = globV14.glob
module.exports.globSync = globV14.globSync
module.exports.globStream = globV14.globStream
module.exports.globStreamSync = globV14.globStreamSync
module.exports.globIterate = globV14.globIterate
module.exports.globIterateSync = globV14.globIterateSync
module.exports.hasMagic = globV14.hasMagic
module.exports.escape = globV14.escape
module.exports.unescape = globV14.unescape
module.exports.Glob = globV14.Glob
module.exports.Minimatch = globV14.Minimatch
