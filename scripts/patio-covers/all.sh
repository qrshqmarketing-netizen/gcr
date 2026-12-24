# Every picture at full size, one after another (about 25 minutes; the graphics chip only takes one at a time). Each is cleaned while the
# next one renders. PY is a Python with numpy, scipy and Pillow. One scene only: bash all.sh <scene> <width> <height> <samples> <variants…>
mkdir -p fin; export LIM=${LIM:-300}
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do for t in 1 2 3;do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v && break;done;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r yard 1440 900 100 {solid,insulated,lattice,unsure}-{dining,lounge,grill,car}
r sky 960 760 130 {solid,insulated,lattice}-{sun,rain,night}
r plan 1280 1000 140 x;r ground 960 600 160 keep new;r step 1440 810 110 1 2 3 4 5;wait;echo ALLDONE
