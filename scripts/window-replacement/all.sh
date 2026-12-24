# Every picture at full size, one after another (about 30 minutes; the graphics chip only takes one at a time). Each is cleaned while the
# next one renders. PY is a Python with numpy, scipy and Pillow. One scene only: bash all.sh <scene> <width> <height> <samples> <variants…>
mkdir -p fin; export LIM=240
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v || node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r open 1280 800 170 picture casement-{0,1,2,3,4,5,6} slider-{0,1,2,3,4,5,6} hung-{0,1,2,3,4,5,6};r glass 1440 810 200 single double triple laminated;r count 1000 640 160 0 3 8 12
r sign 960 640 260 fog draft stick lock car hot;r room 1080 810 240 kitchen bedroom bath living;r wall 1440 810 190 old new only remodel;r label 1000 1250 160 x;wait;echo ALLDONE
