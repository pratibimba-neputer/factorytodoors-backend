const mix = require('laravel-mix')
const path = require('path')

const directory = path.basename(path.resolve(__dirname))
const source = `platform/themes/${directory}`
const dist = `public/themes/${directory}`

mix
    .sass(`${source}/assets/sass/theme.scss`, `${dist}/css/fashion-theme.css`)

if (mix.inProduction()) {
    mix
        .copy(`${dist}/css/fashion-theme.css`, `${source}/public/css`)
}
