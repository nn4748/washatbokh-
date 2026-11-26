// Photo credits. All images are openly licensed (Wikimedia Commons / Flickr via Openverse),
// resized and cropped for this site. Shown in full on the credits page.

import type { ArtId } from './recipes'

export interface PhotoInfo {
  /** CSS object-position for the crop */
  focal: string
  title: string
  creator: string
  license: string
  licenseUrl: string
  page: string
}

export const PHOTOS: Partial<Record<ArtId, PhotoInfo>> = {
  kabsa: { focal: '50% 50%', title: "Kabsa 001", creator: "Vengolis", license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=69236045' },
  saleeg: { focal: '50% 50%', title: "The Hijazi Saleeg", creator: "Sayom", license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=51409077' },
  luqaimat: { focal: '25% 60%', title: "Luqaimat", creator: "Wikiemirati", license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=63730459' },
  adas: { focal: '45% 55%', title: "Red Lentil Soup - Creamy", creator: "bobjudge", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/8286199@N08/3210281474' },
  shakshouka: { focal: '55% 45%', title: "Shakshouka", creator: "George M. Groutas", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/22083482@N03/9994918253' },
  balaleet: { focal: '50% 45%', title: "local bites cafe balaleet", creator: "goodiesfirst", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/49215102@N00/11389698596' },
  salona: { focal: '45% 55%', title: "al fanar saloona dajaj maa adas wa batat", creator: "goodiesfirst", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/49215102@N00/7797136618' },
  mandi: { focal: '50% 50%', title: "Chicken Mandi At Arabian Mandi Hyderabad", creator: "Kavali Chandrakanth KCK", license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en/', page: 'https://commons.wikimedia.org/w/index.php?curid=159793415' },
  harees: { focal: '45% 55%', title: "al fanar harees", creator: "goodiesfirst", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/49215102@N00/7797136886' },
  mujaddara: { focal: '50% 50%', title: "Liat Portal for Foodie Disorder - Mujaddara", creator: "HaJunkiyada", license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=180107233' },
  fattoush: { focal: '50% 50%', title: "fattoush", creator: "stu_spivack", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://www.flickr.com/photos/35034346243@N01/4609742468' },
  hummus: { focal: '55% 50%', title: "Small hummus plate", creator: "illustir", license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0/', page: 'https://www.flickr.com/photos/12505664@N00/27816796763' },
  koshari: { focal: '50% 50%', title: "Cairo koshary", creator: "Arria Belli", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=4493931' },
  biryani: { focal: '50% 60%', title: "Chicken Biryani", creator: "fourfridays", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://www.flickr.com/photos/72586449@N07/34109606322' },
  butterChicken: { focal: '25% 85%', title: "Palak Paneer AUD14.90, Butter Chicken AUD17.90, Dal Makhani AUD12.90 Bombay Beat", creator: "avlxyz", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://www.flickr.com/photos/10559879@N00/3751603633' },
  pasta: { focal: '80% 40%', title: "Spaghetti All' Arrabbiata", creator: "Sebastian Mary", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://www.flickr.com/photos/58862846@N00/311110573' },
  friedRice: { focal: '50% 50%', title: "Egg Fried Rice", creator: "fakelvis", license: 'CC BY-SA 2.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.0/', page: 'https://www.flickr.com/photos/40933543@N00/3177377867' },
  pancakes: { focal: '50% 50%', title: "Pancake stack with honey 2", creator: "Shisma", license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', page: 'https://commons.wikimedia.org/w/index.php?curid=100280040' },
}
