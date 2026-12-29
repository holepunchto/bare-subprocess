const Pipe = require('bare-pipe')

const stdout = new Pipe(1)

stdout.end('hello')
