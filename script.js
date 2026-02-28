const form = document.querySelector("form");
const content = document.querySelector(".content");
const modal = document.querySelector("dialog");
const addBtn = document.querySelector(".add");

const isRead = false;


const myLibrary = [];


function Book(title, author, pages, isRead){
    this.title = title;
    this.author = author;
    this.pages = pages;

    this.isRead = isRead;
   
    this.id = crypto.randomUUID();





}


myLibrary.push(new Book("1984", "George Orwell", 232, false));
myLibrary.push(new Book("1984", "George Orwell", 232, true));
myLibrary.push(new Book("To Kill a Mockingbird", "Harper Lee", 324, true));




function addBookToLibrary(e){

    e.preventDefault();

 const title = document.getElementById("title").value;
 const author = document.getElementById("author").value;
 const pages = document.getElementById("pages").value;

 const book = new Book(title, author, pages, false);

 myLibrary.push(book);

displayBooks();

form.reset();

modal.close();
 


}




function displayBooks(array = myLibrary){

    content.innerHTML = "";
    for(let i = 0; i < array.length; i++){
        let book_info = array[i];


        let cardDiv = document.createElement("div");

        cardDiv.classList.add("book");

        content.appendChild(cardDiv);


        let title = document.createElement("h1");
        title.textContent = `${book_info.title}`

        cardDiv.appendChild(title);

        let aboutDiv = document.createElement("div");
        aboutDiv.classList.add("about");

        cardDiv.appendChild(aboutDiv);



        let authorDiv = document.createElement("div");

        authorDiv.classList.add("author");
        
        authorDiv.textContent = `By: ${book_info.author}`

        aboutDiv.appendChild(authorDiv);


        let pagesDiv = document.createElement("div");
        pagesDiv.classList.add("pages");

        pagesDiv.textContent = `Pages: ${book_info.pages}`

        aboutDiv.appendChild(pagesDiv);




       

        let cardBtn = document.createElement("button");

        cardBtn.textContent = book_info.isRead ? "Already read" : "Not read yet";

        cardBtn.style.backgroundColor = book_info.isRead ? "rgba(0,255,0, 0.1)" : "rgba(255,0,0,0.1";
        cardBtn.style.border = book_info.isRead ? "2px solid rgba(0,255,0, 0.5)" : "2px solid rgba(255,0,0, 0.5)"
        cardBtn.style.color = book_info.isRead ? "rgba(0,255,0,0.5)" : "rgba(255,0,0,0.5)";

       


        cardBtn.addEventListener("click", () => {
            book_info.isRead = !book_info.isRead;
            displayBooks();

        })


         cardDiv.appendChild(cardBtn);





        

        


    }
}





form.addEventListener("submit", addBookToLibrary)


addBtn.addEventListener("click", () =>{
    modal.showModal();
})


document.addEventListener("DOMContentLoaded", function(){
    displayBooks();
})