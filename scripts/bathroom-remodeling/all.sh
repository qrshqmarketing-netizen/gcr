# Every picture at full size, one after another (about 25 minutes; the graphics chip only takes one at a time). Each is cleaned while the
# next one renders. PY is a Python with numpy, scipy and Pillow. One scene only: bash all.sh <scene> <width> <height> <samples> <variants…>
mkdir -p fin
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v || node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r water 1200 1080 240 x;r mirror 1000 1250 200 x;r access 1600 900 240 x;r towels 1500 640 200 wide;r towels 900 1200 200 tall;r layer 1080 810 220 tile membrane board frame
r plan 1440 900 240 {shower,tub,both}-{two,kids,guest,access};r choice 960 720 300 {sinks,drawers,store,light}-{a,b};r job 1440 810 240 8 1 2 3 4 5 6 7;wait;echo ALLDONE
