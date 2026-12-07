#!/bin/sh
# Placeholder photos for the sheet and its GIF. They are not committed (photos/ is in .gitignore);
# without them the sheet shows grey panels. All are free to reuse: CC0 or CC BY-SA, credited below.
#   pourover  "Barista Pourover" by Burst, CC0                         https://stocksnap.io/photo/barista-pourover-6B1SUAYDO1
#   latte     "Barista Latte" by Burst, CC0                            https://stocksnap.io/photo/barista-latte-V7HJ1MBGUP
#   counter   "Business Establishments" by Jazmin Quaynor, CC0         https://stocksnap.io/photo/business-establishments-WP40DVYDWS
#   interior  "Rustic Barista Specialty Coffee Korat" by Takeaway, CC BY-SA 4.0   https://commons.wikimedia.org/w/index.php?curid=76793999
#   room      "Breeze Cafe Interior" by MiriamPschtto, CC BY-SA 3.0    https://commons.wikimedia.org/w/index.php?curid=16748097
#   cherries  "Black Ivory coffee beans" by Blake Dinkin, CC BY-SA 4.0 https://commons.wikimedia.org/w/index.php?curid=91509017
# Needs curl and ImageMagick (magick).
set -e
cd "$(dirname "$0")"; mkdir -p photos
get(){ curl -sfL -A "rest-days-mockup/1.0" "$2" -o "photos/$1.src" && magick "photos/$1.src" -resize '1600x1600>' -quality 82 "photos/$1.jpg" && rm "photos/$1.src" && echo "got $1" || echo "could not get $1 (the sheet shows a grey panel instead)"; }
get pourover https://cdn.stocksnap.io/img-thumbs/960w/6B1SUAYDO1.jpg
get latte    https://cdn.stocksnap.io/img-thumbs/960w/V7HJ1MBGUP.jpg
get counter  https://cdn.stocksnap.io/img-thumbs/960w/WP40DVYDWS.jpg
get interior https://upload.wikimedia.org/wikipedia/commons/6/66/2019_02_Rustic_Barista_Specialty_Coffee_Korat_01.jpg
get room     https://upload.wikimedia.org/wikipedia/commons/5/59/Breeze_Cafe_Interior.jpg
get cherries https://upload.wikimedia.org/wikipedia/commons/6/63/Black_Ivory_coffee_beans.jpg
