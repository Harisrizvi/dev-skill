import"./chunk-FTQION3I.js";var k=`
create table product(
  id text primary key, name text not null check (length(name) between 1 and 60),
  blurb text not null default '', cloth text not null default '', fit text not null default '', care text not null default '',
  img text not null default '', sort int not null default 100, active boolean not null default true);
create table variant(
  id text primary key, product_id text not null references product, size text not null check (size in ('One size','XS','S','M','L','XL')), ord int not null default 0,
  price int not null check (price > 0), stock int not null default 0 check (stock >= 0), low int not null default 2, unique (product_id, size));
create table price_log(id bigserial primary key, variant_id text not null references variant, old int not null, new int not null, who text not null, at timestamptz not null);
create table stock_log(id bigserial primary key, variant_id text not null references variant, delta int not null, why text not null, order_id bigint, who text not null, at timestamptz not null);
create table city(name text primary key, days int not null, fee int not null, cod boolean not null);
create table day_load(day date primary key, used int not null default 0, cap int not null default 60, check (used between 0 and cap));
create table code(
  code text primary key check (code = upper(code)), kind text not null check (kind in ('pct','rs')), amount int not null check (amount > 0),
  starts timestamptz not null, ends timestamptz not null, max_uses int not null, used int not null default 0, per_phone int not null default 1,
  min_sum int not null default 0, on_ boolean not null default true, check (used between 0 and max_uses), check (kind = 'rs' or amount <= 90));
create table orders(
  id bigserial primary key, no text unique, token text not null unique, idem text not null unique, body_hash text not null,
  name text not null, phone text not null, address text not null, city text not null references city, note text not null default '', day date not null,
  how text not null check (how in ('cod','card','jazz','easy','bank')),
  money text not null check (money in ('waiting','courier','received','expired','check','giveback','givenback','part','none')),
  parcel text not null check (parcel in ('none','confirm','topack','sent','delivered','cameback','shelf','damaged','cancelled')),
  goods int not null, off int not null default 0, ship int not null, total int not null check (total = goods - off + ship and total >= 0),
  code text references code, code_held boolean not null default false, stock_held boolean not null default true,
  hold_until timestamptz, tries int not null default 0, track text unique, courier_paid int, flag text not null default '', made timestamptz not null, moved timestamptz not null);
create index orders_open on orders(parcel, money);
create index orders_phone on orders(phone);
create table line(
  id bigserial primary key, order_id bigint not null references orders, variant_id text not null references variant,
  name text not null, size text not null, price int not null, qty int not null check (qty between 1 and 9), off int not null default 0,
  back int not null default 0, back_rs int not null default 0, check (back between 0 and qty), check (back_rs between 0 and price*qty - off));
create index line_order on line(order_id);
create table payment(
  id bigserial primary key, provider text not null, ref text not null, order_id bigint references orders, amount int not null, currency text not null,
  result text not null, at timestamptz not null, unique (provider, ref));
create table refund(id bigserial primary key, order_id bigint not null references orders, idem text not null unique, amount int not null check (amount > 0), why text not null, sent_at timestamptz, ref text, at timestamptz not null);
create table claim(id bigserial primary key, order_id bigint not null references orders, line_id bigint not null references line, qty int not null check (qty > 0), what text not null, state text not null default 'open' check (state in ('open','paid','no')), at timestamptz not null);
create table event(id bigserial primary key, order_id bigint not null references orders, who text not null, words text not null, at timestamptz not null);
create index event_order on event(order_id);
create table tell(product_id text not null references product, phone text not null, at timestamptz not null, told_at timestamptz, primary key (product_id, phone));
create table banner(id int primary key check (id = 1), words text not null, starts timestamptz not null, ends timestamptz not null);
`,f=[["moth","The Moth Jacket","Nearly black in a dark room. Put one light on it and the pile turns deep pink.","Faux fur, 22 mm deep, black satin lining","Short and wide. Take your usual size","Brush it when dry. Dry clean once a year",96e3,[2,4,6,1],"moth1"],["blue-hour","The Blue Hour Jacket","Midnight velvet, filled like a duvet. It takes the colour of whatever lamp you stand under.","Cotton velvet, recycled down","Very wide. Go one size down for a closer fit","Dry clean. Steam the velvet, never iron it",88e3,[3,5,4,2],"bl2"],["cinder","The Cinder Suit","Jacket and wide trousers in copper sequins. Every step throws sparks on the wall.","Matt sequins on soft net, fully lined","Straight. The trousers can be shortened","Dry clean only, inside out",142e3,[1,3,2,0],"ci1"],["static","The Static Dress","Gathered tight and covered in sequins. It is black until the headlights find it.","Plum and copper sequins, stretch lining","Close at the hip, loose in the sleeve","Dry clean only, inside out",74e3,[4,6,3,2],"st2"],["underpass","The Underpass Jacket","A belted leather jacket with a long collar. Turn it up when the wind comes through.","Lamb leather, cotton lining","Made to go over a jumper. Take your usual size","Wipe with a soft cloth. Leather cleaner in spring",124e3,[2,3,3,1],"un2"],["low-sky","The Low Sky Jacket","Waxed leather with a deep collar, for the hour before the rain.","Waxed leather, faux fur collar","Long and straight. Take your usual size","Wax it again every autumn",118e3,[0,0,0,0],"sky1"],["slow","The Slow Dress","Metal thread in the weave. It keeps moving a moment after you stop.","Silk and metal thread","Loose, floor length with a heel","Dry clean only. Hang it up",132e3,[1,2,2,1],"slow1"]],y=[["Lahore",0,400,!0],["Faisalabad",1,500,!0],["Islamabad",1,500,!0],["Rawalpindi",1,500,!0],["Multan",1,500,!0],["Karachi",1,600,!0],["Hyderabad",2,600,!0],["Quetta",2,800,!1]];async function b(t,r){let l=10;for(let[e,i,u,d,c,s,h,p,m]of f){await t("insert into product(id,name,blurb,cloth,fit,care,img,sort) values($1,$2,$3,$4,$5,$6,$7,$8)",[e,i,u,d,c,s,m,l]),l+=10;for(let[a,o]of["XS","S","M","L"].entries())await t("insert into variant(id,product_id,size,ord,price,stock) values($1,$2,$3,$4,$5,$6)",[`${e}-${o.toLowerCase()}`,e,o,a+1,h,p[a]])}for(let e of y)await t("insert into city values($1,$2,$3,$4)",e);let n=e=>new Date(+r+e*864e5).toISOString();await t("insert into code values('AFTERDARK','pct',10,$1,$2,100,0,1,60000,true)",[n(-7),n(21)]),await t("insert into code values('TWOPIECES','rs',10000,$1,$2,50,0,2,150000,true)",[n(-7),n(21)]),await t("insert into code values('EID','pct',20,$1,$2,50,0,1,0,true)",[n(-40),n(-20)])}export{y as CITIES,f as CLOTHES,k as SCHEMA,b as seed};
