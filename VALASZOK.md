## 1. Mi a különbség a User és a Customer tábla között?

A User az, aki a rendszerbe belép és a boltot kezeli, ezért van jelszava és szerepköre. A Customer a vásárló, csak az adatait tároljuk, nem lép be, ezért nincs jelszava.

## 2. Miért kell a User modellnek defaultScope, és miért nem kell a Customernek?

A User táblában jelszó van. A defaultScope miatt a lekérdezések alapból kihagyják a password mezőt. Belépésnél kell a hash összehasonlításhoz. A Customernek nincs jelszava, ezért nincs mit elrejteni.

## 3. Mi történik, ha kitörlöd a MYSQL_HOST sort a .env-ből?

A szerver ugyanúgy eléri az adatbázist, az alapértelmezett érték localhost lehet

## 4. Miért nem duplikál a seed, ha kétszer futtatod?

Mert findOrCreate-et használ, először megkeresi a sort és csak akkor hozza létre, ha nem találja.
