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