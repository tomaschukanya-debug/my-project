const gulp = require('gulp');

exports.copyFiles = async () => {
    return gulp.src('app/*.{html,js}')
        .pipe(gulp.dest('public'));
};