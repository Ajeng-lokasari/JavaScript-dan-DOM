function getpilihanComputer() {
    const comp = Math.random(); 
    if( comp < 0.34 ) return 'gajah';
    if( comp >= 0.34 && comp < 0.67 )  return 'orang';
    return 'semut';
}

function getHasil(comp, player) {
    if( player == comp ) return 'SERI!';
    if( player == 'gajah' ) return ( comp == 'orang' ) ? 'MENANG!' : 'KALAH!';
    if( player == 'orang' ) return ( comp == 'gajah' ) ? 'KALAH!' : 'MENANG!';
    if( player == 'semut' )return ( comp == 'orang' ) ? 'KALAH' : 'MENANG!';
   
}

function putar () {
    const imgcomputer = document.querySelector('.img-komputer');
    const gambar = ['gajah', 'semut', 'orang'];
    let i = 0;
    const waktumulai = new Date(). getTime();
    setInterval(function(){
        if(new Date().getTime() - waktumulai > 1000){
            clearInterval;
            return;
        }
        imgcomputer.setAttribute('src', 'img/' + gambar[i++] + '.png');
        if( i == gambar.lenght){i = 0;}
    }, 100)
}



const pilihan = document.querySelectorAll('li img');
pilihan.forEach(function(pil) {
    pil.addEventListener('click', function() {
    const pilihanComputer = getpilihanComputer();
    const pilihanPlayer = pil.className;
    const hasil = getHasil(pilihanComputer, pilihanPlayer);

    putar ();
    

    setTimeout(function(){
        const imgcomputer = document.querySelector('.img-komputer');
        imgcomputer.setAttribute('src', 'img/' + pilihanComputer +'.png');       

        const info = document.querySelector('.info');
        info.innerHTML = hasil;
    }, 1000)


  
    })

})







/* 
const pGajah = document.querySelector('.gajah');
pGajah.addEventListener('click', function() {
    const pilihanComputer = getpilihanComputer();
    const pilihanPlayer = pGajah.className;
    const hasil = getHasil(pilihanComputer, pilihanPlayer);
    const imgcomputer = document.querySelector('.img-komputer');
    imgcomputer.setAttribute('src', 'img/' + pilihanComputer + '.png');

    const info = document.querySelector('.info');
    info.innerHTML = hasil;
});

const pOrang = document.querySelector('.orang');
pOrang.addEventListener('click', function() {
    const pilihanComputer = getpilihanComputer();
    const pilihanPlayer = pOrang.className;
    const hasil = getHasil(pilihanComputer, pilihanPlayer);
    const imgcomputer = document.querySelector('.img-komputer');
    imgcomputer.setAttribute('src', 'img/' + pilihanComputer + '.png');

    const info = document.querySelector('.info');
    info.innerHTML = hasil;
});

const pSemut = document.querySelector('.semut');
pSemut.addEventListener('click', function() {
    const pilihanComputer = getpilihanComputer();
    const pilihanPlayer = pSemut.className;
    const hasil = getHasil(pilihanComputer, pilihanPlayer);
    const imgcomputer = document.querySelector('.img-komputer');
    imgcomputer.setAttribute('src', 'img/' + pilihanComputer + '.png');

    const info = document.querySelector('.info');
    info.innerHTML = hasil;
}); */