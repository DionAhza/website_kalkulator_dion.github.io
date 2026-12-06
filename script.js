// var angka1 = 5
// var angka2 = 9

// console.log(angka1 + angka2)
//  console.log(angka1 - angka2)
//  console.log(angka1 * angka2)
//  console.log(angka1 / angka2)
//  console.log(angka1 % angka2)

// var nama1  = "louis"
// let nama2 = "Jaka"
// const tanggalLahir = "12 Desember"

// nama1 = "Ujang" 
// nama2 = "Yono"
//  tanggalLahir = "20 Februari"

// console.log(nama1)
// console.log(nama2)
// console.log(tanggalLahir)


// let nomor1 = Number( prompt("Masukan nomor pertama..") )
// let nomor2 = Number( prompt("Masukan nomor kedua....") )

// console.log(nomor1 + nomor2)
// console.log(nomor1 - nomor2)
// console.log(nomor1 * nomor2)
// console.log(nomor1 / nomor2)
// console.log(nomor1 % nomor2)

//  >
// < 
// ==
// !=
// >=
// <=

//  console.log( 10 > 9)

// console.log(37 != 97)


// console.log(>)
// console.log(>)

// if(10 > 3){
//     console.log("horee benar")
// }else{
//     console.log("Yahhh Salah")
// }

// if(){

// }
// let umur = 10

// if(umur >= 13){
//     console.log("boleh masuk smp")
// }else{
//     console.log("Masih SD")
// }

// let umur = prompt("Masukan umur anda")

// if(umur >= 17){
//     console.log("boleh punya ktp")
// }else{
//     console.log("Belum cukup umur")
// }

// let nilai = prompt("masukan nilai anda")
//     if(nilai >= 90){
//         console.log("Nilai A")
//     }else if(  nilai >= 70 && nilai < 90 ){
//         console.log("nilai B")
//     }else{
//         console.log("nilai C")
//     }

// let angka = 8
// if(angka % 2 == 0){
//    console.log("Angka genap")
// }else{
//    console.log("Angka ganjil")
// }

// PERULANGAN / LOOPING
                                    // AUTO_INCREMENT
// for(let nomor = 1; nomor <= 100; nomor++ ){
//     console.log(nomor)
// }

                        //Decrement
// for(let i = 20; i >= 1; i--){
//     console.log(i)
// }
// SEQUENCE
// console.log("BOOM!")


// console.log("Hello world!!")

// for(let i = 1; i <= 100; i++){
//     console.log("Hello world! " + i)
// }

// BUAT  PERULANGAN/ LOOPING angka 1 - 100 mana angka ganjil dan genapnya

// for(let i = 1 ; i <= 100; i++){
//     if(i % 2 == 0){
//         console.log(i + " Adalah angka genap")
//     }else{
//         console.log(i + " Adalah angka ganjil")
//     }
// }

// let angka = 1

// while(angka < 20){
//     console.log(angka + " Masih dibawah 20")

//     angka++
// }


// let nomor = 1

// do{
//    console.log(nomor + " Halo semuanya")

//    nomor++  
// }while(nomor <= 10)


// let kelas_10 = ['andi','budi','doni']

// console.log( kelas_10 )

// let buah = ['pisang','semangka','jeruk','mangga','apel']

// buah.push("lemon")
// buah.pop()
// buah.unshift("delima")
// buah.shift()
// console.log(buah)



// console.log(kota.length)

// console.log( kota.includes("bogor") )

// console.log( kota.indexOf("karawang ") )

// let kota = ['jakarta','bogor','depok','tanggerang ','bekasi']

// kota.pop()
// kota.push("lampung")
// kota.shift()
// kota.unshift('bali')

// kota.splice(0,1)

// kota.splice(1,0, "bandung" )
// console.log(kota)



// let buah = ['pisang','semangka','jeruk','mangga','apel','anggur', 'sirsak','Salak'];

// console.log(buah)


                                // INCREMENT
// for(let nomor = 0; nomor < buah.length ; nomor++){
//     console.log(buah[nomor])
// }


// let kota = ['jakarta','bogor','depok','tanggerang','bekasi']

// console.log(kota)


// let nilai = [90, 60,80,50,100,70]

// for(let i = 0; i < nilai.length; i++){
//     if(nilai[i] >= 75){
//         console.log(nilai[i] + " Lulus")
//     }else{
//         console.log(nilai[i] + " Belum lulus")
//     }
// }

// let angka  = [12,5,8,21,30,17]
// console.log( 4 % 2 == 0)
// Coba kalian pisah dari array diatas mana yang ganjil dan mana yang genap

// document.write("Hello World")


// function salam( firstname , lastname ){
//     document.write("<h1>Assalamualaikum " + firstname + lastname + "</h1>")
//     console.log("Assalamualaikum")
// }

// salam("Bagas ", " Cahyo ")
// salam(" Salim ", "Mudzaki")
// salam()

// function perkenalanan(nama ,  umur, alamat, tanggal_lahir){
//     document.write("<h1> Nama" + nama + "</h1>")
//     document.write("<p>Umur: " + umur + "</p>")
//     document.write("<p>Alamat: " + alamat + "</p>")
//     document.write("<p>Tanggal Lahir: " + tanggal_lahir + "</p>")
// }
// perkenalanan("Bagas Cahyo", 20, "Jl. Raya Bogor", "12 Desember 2003")

// perkenalanan("bagus", 20, "Jl. Raya Bogor", "12 Desember 2003")

// function perkalian(){
//     let angka1 = prompt("Masukan angka ke 1")
//     let angka2 = prompt("Masukan angka ke 2")
//     let hasil = angka1 * angka2
//     document.write("<h1>Hasil dari perkalian " + angka1 + "x" + angka2 + " = " + hasil + "</h1>")
// }
// function pertambahan(){
//     let angka1 = Number( prompt("Masukan angka ke 1") )
//     let angka2 =  Number( prompt("Masukan angka ke 2") )
//     let hasil = angka1 + angka2
