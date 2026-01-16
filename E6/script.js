//DOM Manipulation
// buat elemen baru

const pBaru = document.createElement('p');
const teksBaru = document.createTextNode('paragraf baru');
// simpan tulisan kedalam paragraf
pBaru.appendChild(teksBaru);
//simpan pBaru di akhir section a
const sectionA = document.getElementById('a');
sectionA.appendChild(pBaru)


const liBaru = document.createElement('li');
const teksLiBaru = document.createTextNode('item baru');
liBaru.appendChild(teksLiBaru);

const ul = document.querySelector('section#b ul');
const li2 = document.querySelector('li:nth-child(2)');

ul.insertBefore(liBaru, li2);

const link = document.getElementsByTagName('a')[0];
sectionA.removeChild(link);

const sectionB = document.getElementById('b');
const p4 = sectionB.querySelector('p');

const h2baru = document.createElement('h2');
const teksh2baru = document.createTextNode('Judul baru');

h2baru.appendChild(teksh2baru);

sectionB.replaceChild(h2baru, p4);

pBaru.style.backgroundColor = 'lightgreen';
liBaru.style.backgroundColor = 'lightgreen';
h2baru.style.backgroundColor = 'lightgreen';
