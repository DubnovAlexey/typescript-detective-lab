// Дополнительное задание: модель книги и функция, принимающая объект.
type Book = {
    title: string;
    author: string;
    isAvailable: boolean;
};

const exampleBook: Book = {
    title: "Три товарища",
    author: "Эрих Мария Ремарк",
    isAvailable: false,
};

function getBookSummary(book: Book): string {
    const status: string = book.isAvailable ? "Книга доступна" : "Книга выдана";
    return `${book.title} — ${book.author}. ${status}`;
}

console.log(getBookSummary(exampleBook));