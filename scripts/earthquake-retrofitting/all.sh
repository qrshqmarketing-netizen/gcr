# Every picture at full size, one after another (about 20 minutes; the graphics chip only takes one at a time). Each is cleaned while the
# next one renders. PY is a Python with numpy, scipy and Pillow. One scene only: bash all.sh <scene> <width> <height> <samples> <variants…>
mkdir -p fin; export LIM=${LIM:-300}
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do for t in 1 2 3;do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v && break;done;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r house 1440 900 170 raised-old raised-new slab-old slab-new closed sound moved;r shake 1440 720 160 0 1 2 3 4 5 6 7 8 9 10;r paper 1600 560 120 x
r step 1440 810 140 1 2 3;r look 960 640 170 bolts rust crack lean damp;r folder 960 840 120 1 2 3;wait;echo ALLDONE
