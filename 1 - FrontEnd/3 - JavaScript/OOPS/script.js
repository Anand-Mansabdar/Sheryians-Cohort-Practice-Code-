// function Toffee(name){
//   this.name = name;
//   // this.price = 10; // Wrong way to set default price
// };

// Toffee.prototype.getPrice = function() {
//   return this.price || 10; // Correct way to get price, defaulting to 10 if not set
// } // Correct way to set deafult value
// Toffee.prototype.flavour = "chocolate";

// let t1 = new Toffee("Alpenlibe");
// let t2 = new Toffee("5 Star");


// OOPS Micro Project
class Library{
  constructor(bookName, authorName, price){
    this.books = [];
  }

  addBooks(books){
    this.books.push(...books);
  }

  listBooks(){
    this.books.forEach(function (book, index){
      // console.log(book);
      console.log(`${index+1}) ${book.name} - ${book.author}`)
    })
  }
}

class Book{
  constructor(name, isbn, price, author){
    this.name = name;
    this.isbn = isbn;
    this.price = price;
    this.author = author;
    this.readStatus = false;
  }

  info(){
    console.log(`Book information : \n Name: ${this.name}, ISBN: ${this.isbn}, Price: ${this.price}, Author: ${this.author} and you have ${this.readStatus ? "Read it already" : "not read the book"}` );
  }

  changeReadStatus(){
    this.readStatus = !this.readStatus;
  }
}

let hydLibrary = new Library();
let bhopalLibrary = new Library();

let book1 = new Book("The Alchemist", "1234567890", 299, "Paulo Coelho"); 
let book2 = new Book("Welath is Life", "972567211", 499, "Karish Gupta"); 
let book3 = new Book("Learn what matters !", "9372712112", 399, "Karthikeya Gupta"); 

// hydLibrary.addBook(book1);
// hydLibrary.addBook(book2);
// hydLibrary.addBook(book3);

// Adding the above is being done multiple times
hydLibrary.addBooks([book1, book2, book3])