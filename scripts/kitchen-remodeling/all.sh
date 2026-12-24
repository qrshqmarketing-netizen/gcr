# Every picture at full size, one after another (about 20 minutes; the graphics chip only takes one at a time). Each is cleaned while the next one renders.
mkdir -p fin
r(){ s=$1;w=$2;h=$3;n=$4;shift 4;for v in "$@";do node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v || node render.mjs scenes.js $s $w $h $n fin/$s-$v.f32 $v;wait;$PY post.py $s $v & done;}
[ -n "$1" ] && { r "$@";wait;exit;}
r plan 1440 900 252 island l u galley;r move 1600 900 224 iw ww wi ii;r appl 1680 800 266 x;r door 1000 1250 182 x;r look 1020 680 294 door pan drawer light hood plug;r job 1440 810 238 7 1 5 6 2 3 4;wait
