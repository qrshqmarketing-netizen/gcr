# Every picture at full size, one after another (about 25 minutes; the graphics chip only takes one at a time). Each is cleaned while the
# next one renders. PY is a Python with numpy, scipy and Pillow. One scene only: bash all.sh <scene> <width> <height> <samples> <variants…>
mkdir -p fin; export LIM=240
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v || node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r front 1440 900 140 stucco wood brick unsure;r coat 1200 900 260 thin thick;r check 960 720 300 rub compare press up;r tone 960 720 300 am noon pm corner family;r quote 1000 1250 220 x
r job 1440 810 140 6 5 4 3 2 1;r sun 1280 860 150 0 1 2 3 4 5 6 7 8 9 10 11 12;wait;echo ALLDONE
