const books = [
    {
        title: "React Billionaire",
        pages: 250,
        author: {
            name: 'Alice',
            age: 35
        },
        available: false,
        price: '101€',
        tags: ['advanced', 'js', 'react', 'senior']
    },
    {
        title: "Advanced JS",
        pages: 500,
        author: {
            name: 'Bob',
            age: 20
        },
        available: true,
        price: '25€',
        tags: ['advanced', 'js', 'mid-senior']
    },
    {
        title: "CSS Secrets",
        pages: 320,
        author: {
            name: 'Alice',
            age: 17
        },
        available: true,
        price: '8€',
        tags: ['html', 'css', 'junior']
    },
    {
        title: "HTML Mastery",
        pages: 200,
        author: {
            name: 'Charlie',
            age: 50
        },
        available: false,
        price: '48€',
        tags: ['html', 'advanced', 'junior', 'mid-senior']
    },
];
// SNACK 1

// Crea un array (longBooks) con i libri che hanno più di 300 pagine;

const longBooks = books.filter(n => n.pages > 300);
// console.log (longBooks)

// Creare un array (longBooksTitles) che contiene solo i titoli dei libri contenuti in longBooks.

const longBooksTitles = longBooks.map(b => b.title);
// Stampa in console ogni titolo nella console.
console.log(longBooksTitles)


// SNACK 2
// Creare un array (availableBooks) che contiene tutti i libri disponibili.

const availableBooks = books.filter(b => b.available);

console.log(availableBooks)

// Crea un array (discountedBooks) con gli availableBooks, ciascuno con il prezzo scontato del 20% (mantieni lo stesso formato e arrotonda al centesimo)

const discountedBooks = availableBooks.map(a => {
    const prezzo = parseFloat(a.price)
    const prezzoSconto = prezzo - (prezzo * 20 / 100)
    const obj = {
        ...a,
        price: `${prezzoSconto.toFixed(2)} € `

    }
    return obj
});
console.log(discountedBooks)

const fullPriceBook = discountedBooks.find(d=> Number.isInteger(parseFloat(d.price)));
console.log(fullPriceBook)

// Snack 3

// Creare un array (authors) che contiene gli autori dei libri.

const authors = books.map(a=>a.author);
console.log(authors)

// Crea una variabile booleana (areAuthorsAdults) per verificare se gli autori sono tutti maggiorenni.

const areAuthorsAdults = authors.every(a=> a.age >= 18);
console.log(areAuthorsAdults);


// Ordina l’array authors in base all’età, senza creare un nuovo array.
// (se areAuthorsAdult è true, ordina in ordine crescente, altrimenti in ordine decrescente)

authors.sort((a,b)=>{
    return a.age-b.age
});

// snack 4 
// Creare un array (ages) che contiene le età degli autori dei libri.

const ages = authors.map (a => a.age)
console.log(ages);

// Calcola la somma delle età (agesSum) usando reduce.

const agesSum = ages.reduce((acc, valore)=>{
    return acc + valore 
},0)

console.log(agesSum)
// Stampa in console l’età media degli autori dei libri.

const mediaEta = agesSum / ages.length

console.log(mediaEta)