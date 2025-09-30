function przedstawSie(imie, wiek) {
    console.log(imie);
    console.log(wiek);
}
function obliczPole(dlugosc, szerokosc) {
    return dlugosc*szerokosc;
}
function sprawdzPelnoletnosc(wiek){
    if(wiek>18){
        return true;
    } else {
        return false;
    }
}
function stworzEmail(imie, nazwisko, domena){
    console.log(imie + nazwisko + "@" + domena + ".com");
}

console.log(stworzEmail("aleks","sioma","gmail"));
console.log(sprawdzPelnoletnosc(25));
console.log(sprawdzPelnoletnosc(5));
console.log("pole:" + obliczPole(23,21));
console.log(przedstawSie("aleks",17));
