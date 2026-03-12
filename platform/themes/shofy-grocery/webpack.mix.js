const mix = require('laravel-mix')
const path = require('path')

const directory = path.basename(path.resolve(__dirname))
const source = `platform/themes/${directory}`
const dist = `public/themes/${directory}`

mix
    .sass(`${source}/assets/sass/theme.scss`, `${dist}/css/grocery-theme.css`)

if (mix.inProduction()) {
    mix
        .copy(`${dist}/css/grocery-theme.css`, `${source}/public/css`)
}
