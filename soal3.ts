// Soal 3. Buatlah Bilangan Prima dari NIM. Ambil 2 digit terakhir NIM dan tambahkan 10, jadikan batas akhir pencarian bilangan prima. Buat program TypeScript untuk menampilkan semua bilangan prima dari 1 sampai batas tersebut.

// Contoh: NIM 230411013, 2 digit terakhir  yaitu 13 ditambah 10, sehingga menjadi 23 (batas akhir)

// Output: 2, 3, 5, 7, 11, 13, 17, 19, 23

const nim = "051406571";

const lastTwoDigits = Number(nim.slice(-2));
const limit = lastTwoDigits + 10;

const primes: number[] = [];
for (let n = 2; n <= limit; n+= 1) {
    let isPrime = true;
    for (let d = 2; d * d <= n; d += 1) {
        if (n % d === 0){
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        primes.push(n);
    }
}

console.log(primes.join(", "));