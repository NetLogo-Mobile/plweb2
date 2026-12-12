'use strict'

const { PassThrough, Writable } = require('node:stream')
const tar = require('tar-v8')

function extract(options = {}) {
  if (options.file || options.input) {
    return tar.extract(options)
  }

  const input = new PassThrough()
  // Inner-stream errors are forwarded through the outer writable's pipeline.
  input.on('error', () => {})
  let stopReading
  const extractionPromise = tar.extract({
    ...options,
    input: {
      next() {
        if (input.readableEnded) return Promise.resolve({ done: true })
        return new Promise((resolve, reject) => {
          const cleanup = () => {
            input.off('readable', onReadable)
            input.off('end', onEnd)
            input.off('error', onError)
            stopReading = undefined
          }
          const onEnd = () => {
            cleanup()
            resolve({ done: true })
          }
          const onError = (error) => {
            cleanup()
            reject(error)
          }
          const onReadable = () => {
            const value = input.read()
            if (value !== null) {
              cleanup()
              resolve({ done: false, value })
            }
          }
          stopReading = onEnd
          input.on('readable', onReadable)
          input.once('end', onEnd)
          input.once('error', onError)
          onReadable()
        })
      },
      return() {
        // Cancel a prefetched read without waiting for more download bytes.
        stopReading?.()
        input.resume()
        return Promise.resolve({ done: true, value: undefined })
      },
      [Symbol.asyncIterator]() {
        return this
      },
    },
  })
  extractionPromise.catch(() => {})

  const writable = new Writable({
    write(chunk, encoding, callback) {
      if (input.write(chunk, encoding)) {
        callback()
      } else {
        const onDrain = () => {
          cleanup()
          callback()
        }
        const onError = (error) => {
          cleanup()
          callback(error)
        }
        const cleanup = () => {
          input.off('drain', onDrain)
          input.off('error', onError)
        }
        input.once('drain', onDrain)
        input.once('error', onError)
      }
    },
    final(callback) {
      input.end()
      extractionPromise.then(
        () => {
          if (input.readableEnded) {
            callback()
            return
          }
          input.once('end', callback)
          input.resume()
        },
        (error) => {
          input.destroy(error)
          callback(error)
        },
      )
    },
    destroy(error, callback) {
      if (error && !input.destroyed) input.destroy(error)
      extractionPromise.then(
        () => callback(error),
        (extractError) => callback(error || extractError),
      )
    },
  })

  extractionPromise
    .then(
      () => input.resume(),
      (error) => writable.destroy(error),
    )
    .catch(() => {})

  Object.defineProperty(writable, 'extractionPromise', { value: extractionPromise })
  return writable
}

module.exports = { ...tar, extract }
