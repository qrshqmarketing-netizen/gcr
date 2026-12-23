import sys,numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter as G, median_filter, uniform_filter
SRC='/Users/qrsmarketing/Desktop/Projects/GCR/public/images/concrete-paver-driveway-grass-joints.webp'
im=Image.open(SRC).convert('RGB');W,H=im.size;a=np.asarray(im).astype(np.float32)
K=4
def poly(ps,hole=()):
  m=Image.new('L',(W*2,H*2));d=ImageDraw.Draw(m)
  for p in ps:d.polygon([(x*2,y*2) for x,y in p],fill=255)
  for p in hole:d.polygon([(x*2,y*2) for x,y in p],fill=0)
  return np.asarray(m.resize((W,H),Image.BOX)).astype(np.float32)/255
WIN=[([(669,389),(713,376),(713,463),(669,447)],[(674,394),(709,382),(709,463),(674,447)]),
([(783,354),(837,338),(837,435),(783,448)],[(788,361),(832,347),(832,432),(788,442)]),
([(936,329),(1001,310),(1001,417),(936,428)],[(942,334),(995,319),(995,412),(942,422)]),
([(1104,279),(1191,253),(1191,344),(1104,393)],[(1113,285),(1183,265),(1183,349),(1113,388)]),
([(1328,214),(1437,183),(1437,284),(1328,280)],[(1336,221),(1429,195),(1429,284),(1336,281)]),
([(545,578),(586,570),(586,701),(545,699)],[(552,581),(581,576),(581,695),(552,694)]),
([(600,566),(654,555),(654,703),(600,701)],[(607,571),(646,562),(646,696),(607,695)]),
([(670,557),(723,546),(723,701),(670,698)],[(677,563),(716,555),(716,692),(677,690)])]
outer=[w[0] for w in WIN];inner=[w[1] for w in WIN]
box=lambda x0,y0,x1,y1:[(x0,y0),(x1,y0),(x1,y1),(x0,y1)]
LAMPS=[[(640,400),(662,402),(660,433),(638,432)],[(848,338),(868,338),(868,377),(848,377)],box(512,615,536,648),[(729,592),(760,590),(760,633),(730,633)],box(1007,575,1030,624),[(1723,512),(1764,512),(1764,580),(1723,580)],[(1762,374),(1774,366),(1788,367),(1786,380),(1773,391),(1762,386)],box(907,685,917,701)]
GAR=[(1069,562),(1655,505),(1652,868),(1068,825)]
FR=[(1056,553),(1668,493),(1674,874),(1658,868),(1656,504),(1068,561),(1067,827),(1055,827)]
walls=[[(636,363),(746,271),(888,275),(888,512),(782,476),(636,441)],[(887,274),(916,276),(920,521),(887,512)],
[(915,277),(921,288),(1513,95),(1511,287),(1308,278),(978,463),(991,508),(918,521)],[(1515,197),(1697,150),(1696,295),(1514,286)],
[(991,481),(1308,306),(1821,340),(1821,886),(1674,876),(1668,493),(1056,553),(1055,826),(1020,826),(991,822)],
[(511,551),(626,456),(780,496),(780,813),(724,806),(510,802)],[(779,479),(895,516),(843,529),(850,561),(925,578),(926,792),(779,813)]]
trim=[[(626,353),(746,253),(893,259),(915,274),(889,275),(746,272),(633,365)],[(914,274),(1520,63),(1520,80),(1513,95),(921,289)],[(1514,181),(1706,126),(1704,140),(1698,151),(1514,198)],
[(976,464),(1308,277),(1839,299),(1858,303),(1858,312),(1822,350),(1821,341),(1308,307),(988,484)],[(504,539),(625,437),(782,476),(780,497),(626,457),(511,552)],[(843,528),(990,508),(990,520),(845,540)]]
fence=[[(92,674),(422,672),(436,676),(436,782),(92,818)],[(17,664),(90,664),(92,829),(19,836)],[(0,674),(17,674),(17,834),(0,834)],[(440,646),(512,642),(512,781),(440,781)],[(1821,577),(2000,561),(2000,902),(1821,876)]]
door=[[(944,582),(990,573),(990,790),(944,787)]]
Y=a@np.array([.2126,.7152,.0722],np.float32)
rb=a[...,0]-a[...,2]; g=a[...,1]-a[...,2]
def ss(x,l,h):t=np.clip((x-l)/(h-l),0,1);return t*t*(3-2*t)
xx,yy=np.meshgrid(np.arange(W),np.arange(H))
# plants and lamps in front: anything too green/yellow or too bright for black paint, only where plants stand
veg=np.maximum(ss(G(g,.6),7,16),ss(G(Y,.5),122,150))
zone=poly([[(440,640),(560,640),(560,745),(700,740),(690,620),(725,600),(780,700),(790,740),(940,735),(940,830),(440,830)]])
vm=1-veg*(G(zone,3))
warm=1-ss(rb,60,110)*poly([box(779,470,930,815)])*0  # lamplight on the recess stays
BUSH=[[(990,655),(1004,655),(1018,672),(1030,700),(1032,745),(1026,780),(1022,790),(1022,826),(1013,832),(985,832),(975,790),(970,740),(976,700)],
[(1750,634),(1772,640),(1800,668),(1838,684),(1832,715),(1850,752),(1852,790),(1872,802),(1850,824),(1816,822),(1812,900),(1735,900),(1727,812),(1706,790),(1716,752),(1700,735),(1712,705),(1724,690),(1718,655)]]
sd=np.sqrt(np.maximum(G(Y*Y,2.2)-G(Y,2.2)**2,0));tex=ss(G(sd,1.3),5,8.5);bush=G(poly(BUSH),1.5)*np.maximum(tex,ss(G(rb,1),16,30))
cut=(1-poly(LAMPS))*(1-poly([[(1726,811),(1770,818),(1816,820),(1808,890),(1790,900),(1745,900),(1733,880)],[(979,774),(1021,774),(1017,832),(985,832)]]))
M={}
M['trim']=poly(trim+outer+[FR],inner+[GAR])
M['walls']=poly(walls,outer+[GAR,FR])*(1-M['trim'])
M['garage']=poly([GAR]);M['door']=poly(door);M['fence']=poly(fence)*(1-M['walls'])*(1-M['trim'])
for k in('walls','trim','fence'):M[k]=M[k]*cut*vm*(1-bush)
M['door']=M['door']*(1-ss(Y,120,170))*(1-bush)*(1-ss(-Y,-26,-14))
lin=(a/255)**2.2
def relit(m,gam,level,tint,local=0):
  yl=np.maximum((lin@np.array([.2126,.7152,.0722],np.float32)),1e-4)
  yl=G(yl,.55)
  w=m>.6;ref=np.exp(np.mean(np.log(yl[w])))
  s=(yl/ref)**gam
  if local:
    wt=G(m,local);lr=np.exp(G(np.log(yl)*m,local)/np.maximum(wt,1e-3));s=(yl/lr)**gam*(lr/ref)**(gam*.45)
  c=lin/np.maximum(lin.mean(-1,keepdims=True),1e-4)
  c=np.stack([G(c[...,i],7) for i in range(3)],-1);base=np.median(c[w],0);c=np.clip(c/base,.8,1.5)**tint
  o=level*s[...,None]*c
  o=np.where(o>.7,.7+.3*np.tanh((o-.7)/.3),o)
  return np.clip(o,0,1)**(1/2.2)*255
P={'walls':(.6,.60,.4,60),'trim':(.5,.5,.4),'garage':(.9,.55,.1),'door':(.8,.42,.3),'fence':(.42,.42,.3,40)}
CY0,CY1=24,1024  # the 2:1 stage
L={k:np.dstack([relit(M[k],*P[k]),M[k]*255]).clip(0,255).astype(np.uint8)[CY0:CY1] for k in M}
def recess():
  m=poly([walls[6]]);r=relit(M['walls']*m,.42,.30,.12)[CY0:CY1];mm=m[CY0:CY1,:,None];L['walls'][...,:3]=(L['walls'][...,:3]*(1-mm)+r*mm).astype(np.uint8)
recess()
if __name__=='__main__':
  base=a[CY0:CY1]
  hexc=lambda h:np.array([int(h[i:i+2],16) for i in(1,3,5)],np.float32)/255
  def comp(cols):
    o=base.copy()
    for k,h in cols.items():
      al=L[k][...,3:]/255.;o=o*(1-al)+L[k][...,:3]*hexc(h)*al
    return Image.fromarray(o.astype(np.uint8))
  T=[dict(walls='#4b7470',trim='#f4f2ec',door='#d08c3f'),dict(walls='#ece4d4',trim='#c9b99c',door='#3f5f5a',fence='#ece4d4'),dict(walls='#9dac92',trim='#f3efe5',door='#8a4b32',garage='#f3efe5',fence='#9dac92'),dict(walls='#c08a68',trim='#f0e4d2',garage='#f0e4d2',door='#40565e')]
  sh=Image.new('RGB',(2000,1000))
  for i,t in enumerate(T):
    c=comp(t);c.save(sys.argv[1]+f'/t{i}.jpg',quality=90);sh.paste(c.resize((1000,500)),((i%2)*1000,i//2*500))
  sh.save(sys.argv[1]+'/sheet.jpg',quality=90)

  z=Image.new('RGB',(1500,1500))
  for i,(k,bx) in enumerate([(1,(490,420,1040,830)),(2,(490,420,1040,830)),(1,(1650,330,2000,890)),(0,(1650,330,2000,890)),(1,(0,600,550,840)),(1,(620,200,1240,440))]):
    c=comp(T[k]).crop((bx[0],bx[1]-24,bx[2],bx[3]-24));c.thumbnail((750,500));c=c.resize((750,round(750*c.height/c.width))).crop((0,0,750,500)) if i not in(2,3) else c.resize((round(500*c.width/c.height),500));z.paste(c,(i%2*750,i//2*500))
  z.save(sys.argv[1]+'/zoom.jpg',quality=92)
  O='/Users/qrsmarketing/Desktop/Projects/GCR/public/images/exterior-painting/'
  import os;os.makedirs(O,exist_ok=True)
  X=6
  Image.fromarray(base[:,X:W-X].astype(np.uint8)).resize((1800,900),Image.LANCZOS).save(O+'house.webp',quality=82,method=5)
  for k in L:
    f=Image.fromarray(L[k][:,X:W-X],'RGBA')
    for w,n in((1800,k),(900,k+'-s')):f.resize((w,w//2),Image.LANCZOS).save(O+f'house-{n}.webp',quality=80,alpha_quality=90,method=5)
